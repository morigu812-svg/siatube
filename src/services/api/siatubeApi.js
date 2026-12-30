import { SIATUBE_API_ORIGIN } from "../../config/api.js";
import { kazuReportApiError, kazuClearMusicCachesOnError, kazuNotifyMusicCacheDeletion } from "../diagnostics/errorReporter.js";
import { createKazuApiTraffic, kazuIsRateLimited, kazuMetadataCacheTtl, kazuRateMessage, kazuInvalidCacheValue } from "./apiTrafficControl.js";
import { guardedGet } from "../guard/guarded-request.js";
import { isStandaloneMusicEdition } from "../../utils/musicEdition.js";
import { redactGuardPayload, redactGuardUrl } from "../guard/guard-session.js";
import { loadDisableTimeouts } from "../storage/settingsManager.js";
import { normalizeThumbnailPayload } from "../network/thumbnailSource.js";
import {
  isRequestProxyLoadFailure,
  loadRequestProxy,
  loadRequestProxyJsonp,
  proxiedRequestUrl,
  recordRequestProxyLoadFailure,
  recordRequestProxyLoadSuccess,
  requestProxyJsonp,
  requestProxyTransport,
} from "../network/requestProxy.js";

const DEFAULT_TIMEOUT_MS = 30_000;
const DEFAULT_RETRIES = 1;
const RETRY_DELAY_MS = 250;
const STREAM_CACHE_TTL_MS = 5 * 60 * 1_000;
export const API_CONNECTION_FAILURE_EVENT = "siatube-api-connection-failure";
export const VIDEO_STREAM_ERROR_CODES = new Set([
  "members_only",
  "private",
  "deleted",
  "copyright_removed",
  "account_terminated",
  "unavailable",
  "premiere_scheduled",
]);
const API_HEALTH_URL = `${SIATUBE_API_ORIGIN}/health`;
const API_HEALTH_TIMEOUT_MS = 10_000;

const streamCache = new Map();
const streamRequests = new Map();
let apiHealthProbe = null;

function confirmDirectApiBlock(error) {
  if (typeof window === "undefined" || apiHealthProbe) return;

  apiHealthProbe = (async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_HEALTH_TIMEOUT_MS);
    let receivedJson = false;

    try {
      const response = await fetch(API_HEALTH_URL, {
        method: "GET",
        headers: { Accept: "application/json" },
        credentials: "omit",
        cache: "no-store",
        signal: controller.signal,
      });
      const payload = await response.json();
      receivedJson = response.ok && payload !== null && typeof payload === "object";
    } catch {
      receivedJson = false;
    } finally {
      clearTimeout(timeoutId);
    }

    if (!receivedJson) {
      try {
        window.dispatchEvent(new CustomEvent(API_CONNECTION_FAILURE_EVENT, {
          detail: { error, healthUrl: API_HEALTH_URL, healthJsonReceived: false },
        }));
      } catch {}
    }
  })().finally(() => {
    apiHealthProbe = null;
  });
}

function pruneStreamCache(now = Date.now()) {
  for (const [key, entry] of streamCache) {
    if (!entry || now - entry.createdAt >= STREAM_CACHE_TTL_MS) {
      streamCache.delete(key);
    }
  }
}

export class SiaTubeApiError extends Error {
  constructor(message, details = {}) {
    super(message || "SiaTube API request failed");
    this.name = "SiaTubeApiError";
    this.code = details.code || "SIATUBE_API_ERROR";
    this.status = Number.isFinite(details.status) ? details.status : null;
    this.url = details.url || null;
    this.payload = details.payload ?? null;
    this.unavailable = details.unavailable === true;
    this.retryable = details.retryable === true;
    this.proxyUsed = details.proxyUsed === true;
    this.proxyUrl = details.proxyUrl || null;
    this.proxyTransport = details.proxyTransport || null;
    this.connectionFailure = details.connectionFailure === true;
    if (details.cause !== undefined) this.cause = details.cause;
  }
}

function validationError(message) {
  return new SiaTubeApiError(message, {
    code: "VALIDATION_ERROR",
    retryable: false,
  });
}

function requireString(value, name) {
  if (typeof value !== "string" || value.trim() === "") {
    throw validationError(`${name} is required`);
  }
  return value.trim();
}

function pathSegment(value, name) {
  return encodeURIComponent(requireString(value, name));
}

function booleanQuery(value) {
  return value === true ? "true" : undefined;
}

function requestOptions(options = {}) {
  const result = {};
  for (const key of ["timeout", "retries", "signal", "headers", "cache", "onRequestState"]) {
    if (options[key] !== undefined) result[key] = options[key];
  }
  return result;
}

function buildUrl(path, query = {}) {
  if (typeof path !== "string" || !path.startsWith("/")) {
    throw validationError("API path must start with '/'");
  }

  const url = new URL(path, `${SIATUBE_API_ORIGIN}/`);
  for (const [key, value] of Object.entries(query || {})) {
    if (value === undefined || value === null || value === "") continue;
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item !== undefined && item !== null) {
          url.searchParams.append(key, String(item));
        }
      }
    } else {
      url.searchParams.set(key, String(value));
    }
  }
  return url;
}

function normalizeTimeout(value) {
  if (value === undefined) return DEFAULT_TIMEOUT_MS;
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) {
    throw validationError("timeout must be a non-negative number");
  }
  return parsed;
}

function normalizeRetries(value) {
  if (value === undefined) return DEFAULT_RETRIES;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 0) {
    throw validationError("retries must be a non-negative integer");
  }
  return parsed;
}

function abortError(signal, url = null) {
  const error = new SiaTubeApiError("Request was aborted", {
    code: "ABORTED",
    url,
    cause: signal?.reason,
    retryable: false,
  });
  // Preserve the platform convention used by existing AbortSignal consumers.
  error.name = "AbortError";
  return error;
}

function timeoutError(timeout, url) {
  return new SiaTubeApiError(`Request timed out after ${timeout}ms`, {
    code: "TIMEOUT",
    url,
    retryable: true,
  });
}

function errorMessage(payload, fallback) {
  if (payload && typeof payload === "object") {
    if (typeof payload.message === "string" && payload.message.trim()) {
      return payload.message;
    }
    if (typeof payload.reason === "string" && payload.reason.trim()) {
      return payload.reason;
    }
    if (typeof payload.error === "string" && payload.error.trim()) {
      return payload.error;
    }
  }
  return fallback;
}

function errorCode(payload, fallback) {
  if (payload && typeof payload.code === "string" && payload.code.trim()) {
    return payload.code;
  }
  if (payload && typeof payload.error === "string" && payload.error.trim()) {
    return payload.error;
  }
  return fallback;
}

export function isVideoStreamError(error) {
  return VIDEO_STREAM_ERROR_CODES.has(error?.code);
}

async function readJson(response, url) {
  try {
    if (typeof response.json === "function") return await response.json();
    if (typeof response.text === "function") {
      const text = await response.text();
      return JSON.parse(text);
    }
    throw new Error("Response does not expose a JSON body reader");
  } catch (cause) {
    const status = Number(response?.status) || null;
    const ok = response?.ok ?? (status !== null && status >= 200 && status < 300);
    if (!ok) {
      throw new SiaTubeApiError(
        status === null ? "SiaTube API request failed" : `SiaTube API returned HTTP ${status}`,
        {
          code: "HTTP_ERROR",
          status,
          url,
          retryable: status === null || status === 408 || status === 429 || status >= 500,
        },
      );
    }
    throw new SiaTubeApiError("SiaTube API returned invalid JSON", {
      code: "INVALID_JSON",
      status,
      url,
      retryable: true,
    });
  }
}

function validatePayload(payload, response, url) {
  const status = Number(response?.status) || null;
  const ok = response?.ok ?? (status !== null && status >= 200 && status < 300);
  const safePayload = redactGuardPayload(payload);

  if (!ok) {
    throw new SiaTubeApiError(
      errorMessage(
        safePayload,
        status === null ? "SiaTube API request failed" : `SiaTube API returned HTTP ${status}`,
      ),
      {
        code: errorCode(payload, "HTTP_ERROR"),
        status,
        url,
        payload: safePayload,
        retryable: status === null || status === 408 || status === 429 || status >= 500,
      },
    );
  }

  if (payload && typeof payload === "object" && payload.error) {
    throw new SiaTubeApiError(errorMessage(payload, "SiaTube API returned an error"), {
      code: errorCode(payload, "API_ERROR"),
      status,
      url,
      payload: safePayload,
      retryable: false,
    });
  }

  if (payload && typeof payload === "object" && payload.unavailable === true) {
    throw new SiaTubeApiError(errorMessage(payload, "This video is unavailable"), {
      code: "UNAVAILABLE",
      status,
      url,
      payload: safePayload,
      unavailable: true,
      retryable: false,
    });
  }

  return safePayload;
}

// Preserve the upstream result when a GAS transport returns HTTP 200 around it.
export function normalizeKazuProxyResponse(result, proxyUsed) {
  if (!proxyUsed || Number(result.status) !== 200) return result;
  let normalized = { ...result };
  const envelope = normalized.payload;
  const envelopeStatus = Number(envelope?.status);
  if (envelope && typeof envelope === "object" &&
      typeof envelope.ok === "boolean" &&
      Number.isInteger(envelopeStatus) && envelopeStatus >= 100 && envelopeStatus <= 599 &&
      (Object.prototype.hasOwnProperty.call(envelope, "data") || !envelope.ok)) {
    normalized.status = envelopeStatus;
    normalized.ok = envelope.ok && envelopeStatus >= 200 && envelopeStatus < 300;
    normalized.payload = envelope.data ?? {
      error: typeof envelope.error === "string" ? envelope.error : "Proxy request failed",
      ...(typeof envelope.code === "string" ? {code:envelope.code} : {}),
    };
    normalized.retryAfter = normalized.retryAfter ?? envelope.retryAfter;
  }
  const payload = normalized.payload;
  if (normalized.status === 200) {
    if (payload?.code === "CHALLENGE_REQUIRED") normalized.status = 403;
    else if (payload?.code === "RATE_LIMITED") normalized.status = 429;
    else {
      const message = typeof payload === "string" ? payload :
        typeof payload?.error === "string" ? payload.error :
        typeof payload?.message === "string" ? payload.message : "";
      const match = /^(?:Request failed with status(?: code)?|HTTP)\s*:?\s*([45]\d{2})\b/i.exec(message.trim());
      if (match) {
        normalized.status = Number(match[1]);
        if (typeof payload === "string") normalized.payload = {error:payload};
      } else if ((payload?.ok === false || payload?.error) && /^[45]\d{2}$/.test(String(payload.status ?? payload.statusCode))) {
        normalized.status = Number(payload.status ?? payload.statusCode);
      }
    }
  }
  if (normalized.status >= 400) normalized.retryAfter ??= payload?.retryAfter;
  normalized.ok = normalized.ok && normalized.status >= 200 && normalized.status < 300;
  return normalized;
}

async function performGet(url, options, proxyUrl, proxyTransport) {
  let result;
  if (proxyUrl && proxyTransport === "jsonp") {
    const proxyResponse = await requestProxyJsonp(url, {
      proxyUrl,
      signal: options.signal,
    });
    const status = Number(proxyResponse.status);
    const errorText = typeof proxyResponse.error === "string" && proxyResponse.error.trim()
      ? proxyResponse.error
      : `JSONP proxy returned HTTP ${status}`;
    const payload = Object.prototype.hasOwnProperty.call(proxyResponse, "data")
      ? proxyResponse.data
      : { error: errorText };
    result = {
      ok: proxyResponse.ok === true && status >= 200 && status < 300,
      status,
      payload,
      retryAfter: proxyResponse.retryAfter ?? proxyResponse.data?.retryAfter ?? null,
      guardAction: null,
    };
  } else {
    const response = await fetch(proxiedRequestUrl(url, { url: proxyUrl }), options);
    const retryAfter = response.headers?.get?.("Retry-After") || null;
    let payload;
    try { payload = await readJson(response, redactGuardUrl(url)); }
    catch(error) {
      if (![429,503].includes(Number(response.status))) throw error;
      payload = {code:Number(response.status)===429?"RATE_LIMITED":"HTTP_ERROR"};
    }
    result = {
      ok: response.ok,
      status: response.status,
      payload,
      retryAfter,
      guardAction: response.headers?.get?.("X-Guard-Action") || null,
    };
  }

  result = normalizeKazuProxyResponse(result, Boolean(proxyUrl));
  if (kazuIsRateLimited(result)) { result.status=429;result.ok=false; }
  return result;
}

// Invalidate only a denied video's cached playback data. Do not retry playback,
// reset authorization, change transport, or modify provider restrictions.
export function discardDeniedPlaybackCache(error, videoId) {
  const code = String(error?.code || "").toUpperCase();
  const denied = /^(?:MEMBERS_ONLY|PRIVATE|COPYRIGHT_REMOVED|ACCOUNT_TERMINATED|DELETED|UNAVAILABLE|YT_100|YT_101|YT_150|YT_152|YT_153)$/.test(code) || error?.unavailable === true;
  if (!denied) return false;
  let id = videoId;
  if (!id) {
    try {
      id = /^\/api\/(?:stream\/(?:youtubeeducation\/)?|video\/)([A-Za-z0-9_-]{11})(?:\/|$)/.exec(new URL(error.url).pathname)?.[1];
    } catch {}
  }
  if (!/^[A-Za-z0-9_-]{11}$/.test(id || "")) return false;
  clearStreamCache(id);
  return true;
}

function finalizeRequestError(error, proxyUrl, proxyTransport) {
  const finalError = error instanceof SiaTubeApiError
    ? error
    : new SiaTubeApiError("Failed to reach the SiaTube API", {
      code: "NETWORK_ERROR",
      cause: error,
      retryable: true,
    });
  const proxyUsed = Boolean(proxyUrl);
  finalError.proxyUsed = proxyUsed;
  finalError.proxyUrl = proxyUsed ? proxyUrl : null;
  finalError.proxyTransport = proxyUsed ? proxyTransport : null;
  if (kazuIsRateLimited(finalError)) {
    // Music keeps valid successful responses during rate limits. The existing
    // retry budget, cooldown and authorization policy remain unchanged.
    if(!isStandaloneMusicEdition()){
      clearApiResponseCache();
      streamCache.clear();
    }
    finalError.status=429;
    finalError.code="RATE_LIMITED";
    finalError.connectionFailure=false;
    finalError.message=kazuRateMessage(Math.ceil(kazuApiTraffic.remaining()/1000));
    return kazuReportApiError(finalError, proxyUrl, proxyTransport);
  }
  // Discard transient successful-response caches in both editions on denial.
  // Keep authorization, cooldowns, user storage, and the existing no-retry rule intact.
  if (!/CHALLENGE|VERIFY|POW_FAILED/i.test(String(finalError.code || "")) &&
      ([401,403].includes(Number(finalError.status)) ||
       /UNAUTHORIZED|FORBIDDEN|DENIED/i.test(String(finalError.code || "")))) {
    // An authorization refusal can invalidate all data for this connection.
    // Preserve this existing safety rule; never reuse data after authorization fails.
    const removed=clearApiResponseCache()+streamCache.size;
    streamCache.clear();
    kazuNotifyMusicCacheDeletion(removed);
  }
  const streamCountBeforeDenial=streamCache.size;
  discardDeniedPlaybackCache(finalError);
  kazuNotifyMusicCacheDeletion(streamCountBeforeDenial-streamCache.size);
  // A generic access denial is not a challenge. Do not retry or switch routes.
  if (finalError.status === 401 || finalError.status === 403) {
    finalError.retryable = false;
    finalError.connectionFailure = false;
    if (finalError.code === "CHALLENGE_REQUIRED") {
      finalError.message = "接続の認証が完了しませんでした（HTTP 403）。認証状態を確認してから再試行してください。";
    } else {
      finalError.message = proxyUsed
        ? "接続先またはプロキシがアクセスを拒否しました（HTTP " + finalError.status + "）。利用権限・接続設定を確認してください。"
        : "配信元がアクセスを拒否しました（HTTP " + finalError.status + "）。利用権限を確認してください。";
    }
    return kazuReportApiError(finalError, proxyUrl, proxyTransport);
  }
  finalError.connectionFailure = isRequestProxyLoadFailure(finalError);

  if (finalError.connectionFailure) {
    finalError.originalMessage ||= finalError.message;
    finalError.message = proxyUsed
      ? proxyTransport === "jsonp"
        ? "JSONPプロキシ経由でしあtubeサーバーに接続できませんでした。JSONPまたはプロキシ設定を確認してください。"
        : "プロキシ経由でしあtubeサーバーに接続できませんでした。プロキシ設定またはネットワーク接続を確認してください。"
      : "しあtubeサーバーに接続できませんでした。ネットワーク接続を確認してください。";

    if (!proxyUsed) confirmDirectApiBlock(finalError);
  }

  if (proxyUsed) {
    void recordRequestProxyLoadFailure(proxyUrl, {
      error: finalError,
      transport: proxyTransport,
    }).catch(() => {});
  }
  return kazuReportApiError(finalError, proxyUrl, proxyTransport);
}

function delay(ms, signal) {
  if (ms <= 0) return Promise.resolve();
  if (signal?.aborted) return Promise.reject(abortError(signal));

  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      signal?.removeEventListener?.("abort", onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      signal?.removeEventListener?.("abort", onAbort);
      reject(abortError(signal));
    };
    signal?.addEventListener?.("abort", onAbort, { once: true });
  });
}

/**
 * Perform a GET request against the configured SiaTube origin and parse JSON.
 */
const kazuApiTraffic = createKazuApiTraffic({sleep:delay,makeAbort:abortError,minSpacing:300,cacheLimit:20,onRateLimitWait:()=>kazuClearMusicCachesOnError({status:429,code:"RATE_LIMITED"})});
export function clearApiResponseCache() { return kazuApiTraffic.clearCache(); }
export function pruneInvalidMusicApiCaches(){
  let removed=kazuApiTraffic.pruneInvalidCache();
  const now=Date.now();
  for(const [key,entry] of streamCache){
    if(!entry || now-entry.createdAt>=STREAM_CACHE_TTL_MS || kazuInvalidCacheValue(entry.data)){
      streamCache.delete(key);removed++;
    }
  }
  return removed;
}
export async function getJson(path, options = {}) {
  let timeout=normalizeTimeout(options.timeout);
  try { if(loadDisableTimeouts())timeout=0; } catch {}
  const retries=normalizeRetries(options.retries);
  const url=buildUrl(path,options.query).toString();
  const safeUrl=redactGuardUrl(url);
  const proxyUrl=options.disableProxy === true ? "" : loadRequestProxy().url;
  const proxyTransport=requestProxyTransport(Boolean(proxyUrl)&&loadRequestProxyJsonp());
  const priority=/^\/api\/stream\/[A-Za-z0-9_-]{11}$/.test(path);
  const context={timeout,retries,url,safeUrl,proxyUrl,proxyTransport,priority};
  const request=(signal,onState=options.onRequestState)=>kazuGetJsonNetwork({...options,signal,onRequestState:onState},context);
  const ttl=kazuMetadataCacheTtl(path,options);
  if(!ttl)return request(options.signal);
  const key=JSON.stringify([url,proxyUrl,proxyTransport,timeout,retries,options.retries===0]);
  return kazuApiTraffic.cached(key,ttl,request,options.signal,options.onRequestState);
}

async function kazuGetJsonNetwork(options, context) {
  const {
    query = {},
    signal,
    headers = {},
    cache,
  } = options;
  const {timeout,retries,url,safeUrl,proxyUrl,proxyTransport,priority}=context;
  const onState=phase=>{try{options.onRequestState?.(phase);}catch{}};
  const maxRateRetries=options.retries===0 ? 0 : 2;
  let rateRetries=0;

  if (signal?.aborted) {
    throw finalizeRequestError(abortError(signal, safeUrl), proxyUrl, proxyTransport);
  }

  let lastError = null;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try { await kazuApiTraffic.wait(signal,onState); }
    catch(error) {
      const problem=signal?.aborted ? abortError(signal,safeUrl) : new SiaTubeApiError(error.message,{code:error.code,status:error.status,payload:error.payload,retryable:false});
      throw finalizeRequestError(problem,proxyUrl,proxyTransport);
    }
    const controller = new AbortController();
    let timedOut = false;
    let timeoutId = null;
    const onExternalAbort = () => controller.abort(signal?.reason);

    if (signal) signal.addEventListener("abort", onExternalAbort, { once: true });
    if (timeout > 0) {
      timeoutId = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, timeout);
    }

    try {
      const send = (targetUrl, overrides = {}) => kazuApiTraffic.run(() => {
        onState(targetUrl.includes("/api/__guard/") ? "auth" : "fetching");
        return performGet(targetUrl, {
        method: "GET",
        headers: {
          Accept: "application/json",
          ...headers,
        },
        credentials: "omit",
        redirect: "follow",
        ...(overrides.cache || cache ? { cache: overrides.cache || cache } : {}),
        signal: overrides.signal || controller.signal,
      }, proxyUrl, proxyTransport);
      },overrides.signal || controller.signal,{priority,onState});
      const response = await guardedGet(url, {
        send,
        signal: controller.signal,
      });
      const result = validatePayload(response.payload, response, safeUrl);
      if (proxyUrl) {
        recordRequestProxyLoadSuccess(proxyUrl, { transport: proxyTransport });
      }
      return result;
    } catch (cause) {
      if (signal?.aborted) {
        lastError = abortError(signal, safeUrl);
      } else if (timedOut) {
        lastError = timeoutError(timeout, safeUrl);
      } else if (cause instanceof SiaTubeApiError) {
        lastError = cause;
      } else if (cause?.code === "INVALID_JSON") {
        lastError = new SiaTubeApiError("SiaTube API returned invalid JSONP", {
          code: "INVALID_JSON",
          url: safeUrl,
          retryable: true,
        });
      } else if (typeof cause?.code === "string") {
        lastError = new SiaTubeApiError(cause.message, {
          code: cause.code,
          status: cause.status,
          payload: cause.payload,
          url: safeUrl,
          retryable: cause.retryable === true,
        });
        if (cause.name === "AbortError") lastError.name = "AbortError";
      } else {
        lastError = new SiaTubeApiError("Failed to reach the SiaTube API", {
          code: "NETWORK_ERROR",
          url: safeUrl,
          retryable: true,
        });
      }
    } finally {
      if (timeoutId !== null) clearTimeout(timeoutId);
      if (signal) signal.removeEventListener("abort", onExternalAbort);
    }

    if ([401,403].includes(Number(lastError.status))) throw finalizeRequestError(lastError,proxyUrl,proxyTransport);
    if (kazuIsRateLimited(lastError)) {
      if (!lastError.retryable || rateRetries>=maxRateRetries) throw finalizeRequestError(lastError,proxyUrl,proxyTransport);
      rateRetries++;
      // Independent bounded rate-limit retry budget. The shared gate respects
      // Retry-After and prevents every caller from immediately retrying.
      attempt--;
      continue;
    }
    if (!lastError.retryable || attempt >= retries) {
      throw finalizeRequestError(lastError, proxyUrl, proxyTransport);
    }
    const retryDelay = RETRY_DELAY_MS * (attempt + 1);
    onState("retrying");
    try {
      await delay(retryDelay, signal);
    } catch (cause) {
      throw finalizeRequestError(cause, proxyUrl, proxyTransport);
    }
  }

  throw finalizeRequestError(
    lastError || new SiaTubeApiError("SiaTube API request failed"),
    proxyUrl,
    proxyTransport,
  );
}

async function getThumbnailJson(path, options = {}, videoId = "") {
  const { signal } = options;
  if (signal?.aborted) throw abortError(signal);

  // Request the API's embedded-image representation, as used by the
  // earlier working thumbnail release. Keep existing authentication,
  // transport, request limits, cancellation, and error handling intact.
  const mode = "txt";
  const payload = await getJson(path, {
    ...options,
    query: { ...options.query, img: mode },
  });
  if (signal?.aborted) throw abortError(signal);
  return normalizeThumbnailPayload(payload, { mode, videoId });
}

// Shared by the standard and Music search screens. Keep raw and continuation requests on their original API.
async function kazuCatalogSearch(q,options,fallback){
 const controller=new AbortController();
 const cancel=()=>controller.abort();
 const signal=options.signal;
 if(signal?.aborted)throw signal.reason;
 signal?.addEventListener('abort',cancel,{once:true});
 const timer=setTimeout(cancel,15500);
 try{
  const url=new URL('https://bskmgytpfhmjhrclcohf.supabase.co/functions/v1/kazutube-search');
  url.searchParams.set('q',q);
  const res=await fetch(url,{signal:controller.signal,credentials:'omit'});
  if(res.ok){
   const data=await res.json();
   const items=data.items.map(row=>{
    const channelId=row.channelUrl?.match(/\/channel\/(UC[\w-]{22})/)?.[1]||'';
    if(row.channelCard)return {type:'channel',channelName:row.title,channelId:new URL(row.href).pathname.split('/')[2]};
    if(!row.id){
     const playlistId=new URL(row.href).searchParams.get('list');
     return {type:'playlist',playlistId,videoId:playlistId,title:row.title};
    }
    const [views,publishedTime]=String(row.meta||'').split(' • ');
    const count=views.replaceAll(',','').match(/^([\d.]+)\s*([万億KM]?)/i);
    const raw=count?Math.round(Number(count[1])*({'万':1e4,'億':1e8,K:1e3,M:1e6}[count[2].toUpperCase()]||1)):0;
    return {type:'video',videoId:row.id,title:row.title,channelId,channelName:row.author,
     duration:row.duration,isShort:!!row.short,viewCounts:{short:views,raw},publishedTime,
     thumbnail:'https://i.ytimg.com/vi/'+row.id+'/hqdefault.jpg'};
   });
   if(items.length)return {items,continuationToken:null,source:data.source};
  }
 }catch(error){
  if(signal?.aborted)throw error;
 }finally{
  clearTimeout(timer);
  signal?.removeEventListener('abort',cancel);
 }
 return fallback();
}

export function search(input, options = {}) {
  const params = typeof input === "string" ? { q: input } : (input || {});
  const mergedOptions = typeof input === "object" && input !== null
    ? { ...requestOptions(input), ...requestOptions(options) }
    : requestOptions(options);
  const queryValue = params.q ?? params.query;
  const q = typeof queryValue === "string" ? queryValue.trim() : "";
  const token = typeof params.token === "string" ? params.token.trim() : "";
  if (!q && !token) throw validationError("q or token is required");

  if(params.catalog&&q&&!token&&!params.raw)return kazuCatalogSearch(q,mergedOptions,()=>search({...params,catalog:false},options));
  return getThumbnailJson("/api/search", {
    ...mergedOptions,
    query: {
      q: q || undefined,
      token: token || undefined,
      raw: booleanQuery(params.raw),
    },
  });
}

export function suggest(keyword, options = {}) {
  const value = requireString(keyword, "keyword");
  return getJson("/api/suggest/", {
    ...requestOptions(options),
    query: { keyword: value },
  });
}

export function video(id, options = {}) {
  const depth = options.depth;
  if (depth !== undefined && (!Number.isInteger(Number(depth)) || Number(depth) < 0)) {
    throw validationError("depth must be a non-negative integer");
  }
  const videoId = requireString(id, "id");
  let requestId = videoId;
  let token = options.token;
  let queryDepth = depth;
  // The API officially supports this embedded form. Its deployed depth query
  // currently ignores depth=2, while the embedded form performs the promised
  // initial related-video expansion.
  if (depth !== undefined) {
    requestId = options.token
      ? `${videoId}====token==i==${options.token}==p==depth==i==${depth}`
      : `${videoId}====depth==i==${depth}`;
    token = undefined;
    queryDepth = undefined;
  }
  return getThumbnailJson(`/api/video/${pathSegment(requestId, "id")}`, {
    ...requestOptions(options),
    query: {
      token,
      depth: queryDepth,
      raw: booleanQuery(options.raw),
    },
  }, videoId);
}

export function comments(videoId, options = {}) {
  const id = requireString(videoId, "videoId");
  if (options.sort !== undefined && options.sort !== "top" && options.sort !== "new") {
    throw validationError("sort must be 'top' or 'new'");
  }
  return getJson("/api/comments", {
    ...requestOptions(options),
    query: {
      videoId: id,
      sort: options.sort,
      continuation: options.continuation,
      raw: booleanQuery(options.raw),
    },
  });
}

export function commentReplies(videoId, continuation, options = {}) {
  return getJson("/api/comment/replies", {
    ...requestOptions(options),
    query: {
      videoId: requireString(videoId, "videoId"),
      continuation: requireString(continuation, "continuation"),
      raw: booleanQuery(options.raw),
    },
  });
}

export function channel(id, options = {}) {
  return getThumbnailJson(`/api/channel/${pathSegment(id, "id")}`, {
    ...requestOptions(options),
    query: { raw: booleanQuery(options.raw) },
  });
}

export function playlist(id, options = {}) {
  return getThumbnailJson(`/api/playlist/${pathSegment(id, "id")}`, {
    ...requestOptions(options),
    query: {
      token: options.token,
      v: options.v,
      raw: booleanQuery(options.raw),
    },
  });
}

function withSignal(promise, signal) {
  if (!signal) return promise;
  if (signal.aborted) return Promise.reject(abortError(signal));

  return new Promise((resolve, reject) => {
    const onAbort = () => {
      signal.removeEventListener("abort", onAbort);
      reject(abortError(signal));
    };
    signal.addEventListener("abort", onAbort, { once: true });
    promise.then(
      (value) => {
        signal.removeEventListener("abort", onAbort);
        resolve(value);
      },
      (error) => {
        signal.removeEventListener("abort", onAbort);
        reject(error);
      },
    );
  });
}

export function stream(videoId, options = {}) {
  const id = requireString(videoId, "videoId");
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) {
    throw validationError("videoId must be an 11-character YouTube video ID");
  }
  if (options.signal?.aborted) return Promise.reject(abortError(options.signal));

  const origin =
    options.origin === undefined ? "" : requireString(options.origin, "origin");
  const cacheKey = `${id}\u0000${origin}`;

  const now = Date.now();
  pruneStreamCache(now);
  const cached = streamCache.get(cacheKey);
  if (!options.forceRefresh && cached && now - cached.createdAt < STREAM_CACHE_TTL_MS) {
    return withSignal(Promise.resolve(cached.data), options.signal);
  }
  if (cached) streamCache.delete(cacheKey);

  let pending = streamRequests.get(cacheKey);
  if (!pending) {
    const controller = new AbortController();
    pending = getJson(`/api/stream/${pathSegment(id, "videoId")}`, {
      ...requestOptions({ ...options, signal: controller.signal }),
      query: { origin: origin || undefined },
    })
      .then((data) => {
        streamCache.set(cacheKey, { createdAt: Date.now(), data });
        return data;
      })
      .finally(() => {
        if (streamRequests.get(cacheKey) === pending) {
          streamRequests.delete(cacheKey);
        }
      });
    pending.cancel = () => controller.abort();
    streamRequests.set(cacheKey, pending);
  }

  return withSignal(pending, options.signal);
}

export function youtubeEducationStream(videoId, options = {}) {
  const id = requireString(videoId, "videoId");
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) {
    throw validationError("videoId must be an 11-character YouTube video ID");
  }
  return getJson(`/api/stream/youtubeeducation/${pathSegment(id, "videoId")}`, {
    ...requestOptions(options),
    query: { origin: "siatube" },
    cache: "no-store",
  });
}

export function cancelStreamRequest(videoId, origin = "") {
  const id = requireString(videoId, "videoId");
  const normalizedOrigin = origin === "" ? "" : requireString(origin, "origin");
  const cacheKey = `${id}\u0000${normalizedOrigin}`;
  const pending = streamRequests.get(cacheKey);
  if (!pending) return false;
  streamRequests.delete(cacheKey);
  pending.cancel?.();
  return true;
}

export function streamStatus(options = {}) {
  return getJson("/api/stream/status", {
    ...requestOptions(options),
    cache: "no-store",
  });
}

export function clearStreamCache(videoId) {
  if (videoId === undefined) {
    streamCache.clear();
    return;
  }
  const id = requireString(videoId, "videoId");
  for (const key of streamCache.keys()) {
    if (key.startsWith(`${id}\u0000`)) streamCache.delete(key);
  }
}

export {
  DEFAULT_RETRIES,
  DEFAULT_TIMEOUT_MS,
  STREAM_CACHE_TTL_MS,
};
