import { kazuUserErrorMessage } from "../../services/diagnostics/userErrorMessage.js";
export function createMp4PlaybackSession({
  fetchStream, selectCandidates, onChange = () => {}, onFailure = () => {}, now = Date.now,
  makeController = () => new AbortController(),
  apiDeadline = 120000, mediaIdleDeadline = 30000, mediaTotalDeadline = 120000,
}) {
  let active = null, sequence = 0, state = {phase:"request", key:0, src:"", audioSrc:"", error:"", elapsed:0, percent:null, index:0, count:0, hasPlayed:false};
  function set(next) {
    if (Object.keys(next).every(key => Object.is(state[key], next[key]))) return;
    state = {...state, ...next};
    onChange({...state});
  }
  function cancel() {
    const previous = active;
    active = null;
    previous?.controller.abort();
  }
  function fail(message, code = "MEDIA_ERROR") {
    cancel();
    set({phase:"error", src:"", audioSrc:"", error:message});
    try { onFailure({code}); } catch {}
  }
  function choose(index, reason = "") {
    if (!active) return;
    if (index >= active.urls.length) {
      fail(reason || "MP4を再生できませんでした。再取得してください。");
      return;
    }
    active.mediaStart = active.lastProgress = now();
    active.hasPlayed = false;
    active.lastPlaybackTime = 0;
    const candidate = active.urls[index];
    set({phase:"media", key:++sequence, src:candidate.url, audioSrc:candidate.audioUrl, error:"", elapsed:0,
      percent:null, index:index+1, count:active.urls.length, hasPlayed:false});
  }
  async function start(id, quality = "360p") {
    cancel();
    const ctx = {controller:makeController(), started:now(), urls:[], mediaStart:0, lastProgress:0, hasPlayed:false};
    active = ctx;
    set({phase:"request", requestPhase:"queued", key:++sequence, src:"", audioSrc:"", error:"", elapsed:0, percent:null, index:0, count:0, hasPlayed:false});
    try {
      if (!/^[A-Za-z0-9_-]{11}$/.test(id || "")) throw new Error("動画IDが不正です。");
      const data = await fetchStream(id, {
        signal:ctx.controller.signal, timeout:apiDeadline, retries:1, cache:"no-store",
        onRequestState: phase => {
          if (active === ctx && state.phase === "request") set({requestPhase:phase});
        },
      });
      if (active !== ctx) return;
      const seen = new Set();
      ctx.urls = selectCandidates(data, quality).filter(item => {
        if (!item?.url) return false;
        const key = JSON.stringify([item.url,item.audioUrl || ""]);
        if (seen.has(key)) return false;
        seen.add(key);return true;
      }).map(item => ({url:item.url,audioUrl:item.audioUrl || ""}));
      if (!ctx.urls.length) { fail(quality === "auto" ? "この動画には対応するMP4が提供されていません。別の曲を選んでください。" : quality === "720p" ? "720pの音声付きMP4、または同期再生に必要な映像・音声が提供されていません。設定で画質を変更してください。" : "360pの音声付きMP4が提供されていません。設定で画質を変更してください。", "UNAVAILABLE"); return; }
      choose(0);
    } catch (error) {
      if (active !== ctx) return;
      fail(kazuUserErrorMessage(error,"play"), error?.code === "TIMEOUT" ? "TIMEOUT" : "API_ERROR");
    }
  }
  function tryNext(message) {
    if (!active) return;
    if (!active.hasPlayed && state.index < active.urls.length) choose(state.index, message);
    else fail(message);
  }
  function tick() {
    if (!active) return;
    const t = now();
    if (state.phase === "request") {
      const elapsed = t - active.started;
      if (elapsed >= apiDeadline) { fail("配信サーバーから動画情報が返りませんでした。再取得してください。", "TIMEOUT"); return; }
      set({elapsed:Math.floor(elapsed/1000)});
    } else if (state.phase === "media" || state.phase === "waiting") {
      const elapsed = t - active.mediaStart;
      if (t-active.lastProgress >= mediaIdleDeadline || elapsed >= mediaTotalDeadline) {
        tryNext("動画データの読み込みが停止しました。再取得してください。");
        return;
      }
      set({elapsed:Math.floor(elapsed/1000)});
    }
  }
  function event(key, type, percent = null) {
    if (!active || !state.src || key !== state.key) return;
    const t = now();
    if (percent !== null && (state.percent === null || percent > state.percent)) active.lastProgress = t;
    if (type === "error" || type === "media-network" || type === "media-decode" || type === "media-unsupported") { const message = type === "media-network" ? "MP4の通信が中断されました。再取得してください。" : type === "media-decode" ? "この動画の映像や音声を読み取れません。再取得するか、設定で対応する画質に変更してください。" : type === "media-unsupported" ? "この端末は現在の動画形式に対応していません。設定で対応する画質を選択するか、別の曲を選んでください。" : "MP4を再生できませんでした。再取得してください。"; tryNext(message); return; }
    if (type === "progress" || type === "metadata") active.lastProgress = t;
    if (type === "manual") { set({phase:"manual", percent}); return; }
    if (type === "play") {
      if (state.phase === "manual" || state.phase === "ready") {
        active.mediaStart = active.lastProgress = t;
        set({phase:"media", elapsed:0, percent});
      }
      return;
    }
    if (type === "playing") {
      active.hasPlayed = true;
      active.lastProgress = t;
      set({phase:"ready", percent, hasPlayed:true});
      return;
    }
    if (type === "ready" || type === "pause") {
      if (state.phase !== "manual") set({phase:"ready", percent});
      else set({percent});
      return;
    }
    if (type === "waiting") {
      if (state.phase === "ready") {
        active.mediaStart = active.lastProgress = t;
        set({phase:"waiting", elapsed:0, percent});
      } else set({percent});
      return;
    }
    set({percent});
  }
  // Media clocks are a second source of truth when Safari skips a playing event,
  // or when a network stall is reported while already-buffered media keeps playing.
  function observe(key, media, percent = null) {
    if (!active || !state.src || key !== state.key || !media) return;
    const position = Number(media.currentTime);
    if (!Number.isFinite(position)) return;
    const advanced = position > (active.lastPlaybackTime ?? 0) + 0.001;
    active.lastPlaybackTime = position;
    if (advanced && !media.paused && !media.seeking && !media.ended) {
      event(key, "playing", percent);
    } else {
      event(key, "update", percent);
    }
  }
  return {start, cancel, tick, event, observe, getState:() => ({...state})};
}
