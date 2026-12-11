const KAZU_DIAGNOSTIC_VERSION="2.2.100";
// Clear only disposable application data. Never reset authorization, traffic
// cooldowns, failure state, saved history, preferences, or active playback.
let kazuMusicCacheClearers=[];
export function kazuRegisterMusicCacheCleanup(clearers){
  kazuMusicCacheClearers=clearers.filter(clear=>typeof clear==="function");
}
export function kazuClearMusicCachesOnError(error, root=globalThis.document?.documentElement){
  if(root?.getAttribute?.("data-kazu-edition")!=="music")return false;
  if(error?.name==="AbortError"||["ABORTED","TEST"].includes(error?.code))return false;
  if(!kazuMusicCacheClearers.length)return false;
  let complete=true,removed=0;
  for(const clear of kazuMusicCacheClearers){
    try{const count=clear();if(Number.isInteger(count)&&count>0)removed+=count;}catch{complete=false}
  }
  if(complete)kazuNotifyMusicCacheDeletion(removed,root);
  return complete&&removed>0;
}
export function kazuNotifyMusicCacheDeletion(removed,root=globalThis.document?.documentElement){
  if(removed>0&&root?.getAttribute?.("data-kazu-edition")==="music"){
    try{kazuShowMusicCacheCleared(root?.ownerDocument)}catch{}
  }
}
let kazuMusicCacheNoticeTimer=null;
function kazuShowMusicCacheCleared(doc){
  if(!doc?.body)return;
  const id="kazu-music-cache-cleared-notice";
  let notice=doc.getElementById(id);
  if(!notice){
    notice=doc.createElement("div");
    notice.id=id;
    notice.setAttribute("role","status");
    notice.setAttribute("aria-live","polite");
    notice.style.cssText="position:fixed;left:50%;bottom:calc(88px + env(safe-area-inset-bottom, 0px));transform:translateX(-50%);z-index:2147483647;max-width:calc(100vw - 32px);box-sizing:border-box;padding:11px 18px;border-radius:12px;background:#242424;color:#fff;box-shadow:0 4px 18px #0003;font:500 14px/1.4 system-ui,sans-serif;text-align:center;pointer-events:none;";
    doc.body.appendChild(notice);
    notice.textContent="キャッシュを削除しました";
  }
  if(kazuMusicCacheNoticeTimer!==null)clearTimeout(kazuMusicCacheNoticeTimer);
  kazuMusicCacheNoticeTimer=setTimeout(()=>{
    notice.remove();
    kazuMusicCacheNoticeTimer=null;
  },3000);
}

const KAZU_DIAG_PAGES=["home","search","watch","channel","playlist","subscriptions","playlists","history","settings","other"];
const KAZU_DIAG_OPS=["search","suggest","video","stream","comments","channel","playlist","trending","guard","api","runtime","vue","media","test"];
const KAZU_DIAG_CODES=["HTTP_ERROR","API_ERROR","SIATUBE_API_ERROR","NETWORK_ERROR","INVALID_JSON","TIMEOUT","RATE_LIMITED","CHALLENGE_REQUIRED","CHALLENGE_FAILED","VERIFY_FAILED","GUARD_NETWORK_ERROR","INVALID_VERIFY_RESPONSE","POW_FAILED","CHALLENGE_EXPIRED","INTERNAL_GUARD_ERROR","UNAVAILABLE","members_only","private","deleted","copyright_removed","account_terminated","unavailable","premiere_scheduled","TypeError","ReferenceError","SyntaxError","RangeError","SecurityError","NotSupportedError","Error","MEDIA_NETWORK","MEDIA_DECODE","MEDIA_UNSUPPORTED","MEDIA_ERROR","TEST"];
const KAZU_DIAG_TRANSPORTS=["direct","fetch","jsonp","none"];
function kazuDiagEnum(v,allowed,fallback){return allowed.includes(v)?v:fallback;}
const KAZU_ERROR_LOG_ENDPOINT="https://script.google.com/macros/s/AKfycbxxTEm-5fegygmlcDbSG7qeb4gX1pk6EQNMpQwIgRK7Iw_g_xW8TheiS2HAlBgjA_JNpw/exec";
const KAZU_DIAG_OPT_OUT="kazuErrorDiagnosticsDisabled";
let kazuDiagSessionPreference=null;
export function kazuDiagnosticsConfigured(){return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(KAZU_ERROR_LOG_ENDPOINT);}
export function kazuDiagnosticsEnabled(){if(!kazuDiagnosticsConfigured())return false;if(kazuDiagSessionPreference!==null)return kazuDiagSessionPreference;try{return globalThis.localStorage?.getItem(KAZU_DIAG_OPT_OUT)!=="1";}catch{return true;}}
const kazuDiagQueue=new Map();
const KAZU_DIAG_PENDING="kazuErrorDiagnosticsPendingV1";
let kazuDiagTimer=null,kazuDiagWindow=0,kazuDiagSent=0,kazuDiagInFlight=false,kazuDiagRetryAt=0,kazuDiagRestored=false,kazuDiagEpoch=0,kazuDiagTesting=false;
function kazuDiagKey(e){return JSON.stringify([e.version,e.page,e.operation,e.code,e.status,e.transport]);}
function kazuSaveDiagnostics(){
 try{if(kazuDiagQueue.size&&kazuDiagnosticsEnabled())globalThis.localStorage?.setItem(KAZU_DIAG_PENDING,JSON.stringify([...kazuDiagQueue.values()]));else globalThis.localStorage?.removeItem(KAZU_DIAG_PENDING);}catch{}
}
function kazuRestoreDiagnostics(){
 if(kazuDiagRestored)return;kazuDiagRestored=true;
 if(!kazuDiagnosticsEnabled()){kazuSaveDiagnostics();return;}
 try{const saved=JSON.parse(globalThis.localStorage?.getItem(KAZU_DIAG_PENDING)||"[]");
 if(!Array.isArray(saved))return;
 for(const e of saved.slice(0,10)){
  if(!e||typeof e.version!=="string"||!/^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(e.version)||!KAZU_DIAG_PAGES.includes(e.page)||!KAZU_DIAG_OPS.includes(e.operation)||!KAZU_DIAG_CODES.includes(e.code)||!KAZU_DIAG_TRANSPORTS.includes(e.transport)||!Number.isInteger(e.count)||e.count<1||e.count>1000||!Number.isInteger(e.status)||(e.status!==0&&(e.status<400||e.status>599)))continue;
  const record={version:e.version,page:e.page,operation:e.operation,code:e.code,status:e.status,transport:e.transport,count:e.count};kazuDiagQueue.set(kazuDiagKey(record),record);
 }}catch{}
}
export function kazuSetDiagnosticsEnabled(on){
 kazuDiagSessionPreference=Boolean(on);try{globalThis.localStorage?.setItem(KAZU_DIAG_OPT_OUT,on?"0":"1");}catch{}
 if(!on){kazuDiagEpoch++;kazuDiagQueue.clear();if(kazuDiagTimer!==null)clearTimeout(kazuDiagTimer);kazuDiagTimer=null;kazuSaveDiagnostics();}
 else{kazuRestoreDiagnostics();kazuScheduleDiagnostics();}
}
let kazuDiagRouteReader=null;
export function kazuDiagnosticPage(route){
 const path=String(route?.path||"");
 if(path==="/music"){
  if(route?.query?.v)return "watch";
  if(route?.query?.section==="history")return "history";
  if(route?.query?.q)return "search";
  return "home";
 }
 if(path==="/shorts")return "watch";
 return kazuDiagEnum(path.split("/").filter(Boolean)[0]||"home",KAZU_DIAG_PAGES,"other");
}
function kazuDiagPage(){
 try{const route=kazuDiagRouteReader?.();if(route)return kazuDiagnosticPage(route);}catch{}
 return kazuDiagnosticPage({path:globalThis.location?.pathname||""});
}
export function kazuDiagnosticVueContext(instance){
 const name=instance?.$options?.name||instance?.$?.type?.__name||"";
 if(name==="SettingsView"||name==="SettingsModal")return {page:"settings",operation:"vue"};
 if(["StreamPlayer","StreamMp4","StreamType1","StreamType2","StreamType3","Type2PlayerControls","ExternalHlsPlayer","PlayerLoading"].includes(name))return {page:"watch",operation:"media"};
 if(name==="Comment")return {page:"watch",operation:"comments"};
 if(name==="ChannelView")return {page:"channel",operation:"channel"};
 return {page:kazuDiagPage(),operation:"vue"};
}
export function kazuDiagnosticApiOperation(url){const segment=/^https?:\/\/[^/?#]+\/api\/([a-z_]+)(?:[/?#]|$)/i.exec(String(url||""))?.[1];return segment==="__guard"?"guard":kazuDiagEnum(segment,KAZU_DIAG_OPS,"api");}
export function kazuDiagnosticRecord(error,{operation="runtime",transport="none",page=kazuDiagPage()}={}){
 if(error?.name==="AbortError"||["ABORTED","VALIDATION_ERROR"].includes(error?.code))return null;
 const status=Number(error?.status);
 let code=kazuDiagEnum(error?.code,KAZU_DIAG_CODES,kazuDiagEnum(error?.name,KAZU_DIAG_CODES,"Error"));
 // Preserve confirmed HTTP failures and recognized authorization/video codes.
 if([401,403].includes(status)&&["Error","API_ERROR","SIATUBE_API_ERROR"].includes(code))code="HTTP_ERROR";
 return {version:KAZU_DIAGNOSTIC_VERSION,page:kazuDiagEnum(page,KAZU_DIAG_PAGES,"other"),operation:kazuDiagEnum(operation,KAZU_DIAG_OPS,"runtime"),code,status:Number.isInteger(status)&&status>=400&&status<=599?status:0,transport:kazuDiagEnum(transport,KAZU_DIAG_TRANSPORTS,"none"),count:1};
}
async function kazuSendDiagnosticBatch(events){
 const response=await fetch(KAZU_ERROR_LOG_ENDPOINT,{method:"POST",mode:"cors",redirect:"follow",credentials:"omit",referrerPolicy:"no-referrer",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify({schema:1,events}),keepalive:true});
 if(!response.ok)throw new Error("HTTP "+response.status);
 const result=await response.json();
 if(result?.ok===true&&result.saved===events.length)return result;
 const allowed=["invalid_payload","invalid_json","invalid_batch","invalid_event","busy","not_configured","rate_limited","missing_sheet","sheet_limit","write_failed"];
 const error=new Error(allowed.includes(result?.error)?result.error:"invalid_response");
 error.retryable=["busy","rate_limited"].includes(result?.error);throw error;
}
function kazuScheduleDiagnostics(delay=4000){
 if(!kazuDiagnosticsEnabled()||!kazuDiagQueue.size||kazuDiagTimer!==null||kazuDiagInFlight)return;
 kazuDiagTimer=setTimeout(()=>{void kazuFlushDiagnostics();},Math.max(delay,kazuDiagRetryAt-Date.now()));
}
async function kazuFlushDiagnostics(){
 if(kazuDiagTimer!==null)clearTimeout(kazuDiagTimer);kazuDiagTimer=null;
 if(!kazuDiagnosticsEnabled()){kazuDiagQueue.clear();kazuSaveDiagnostics();return;}
 if(kazuDiagInFlight||!kazuDiagQueue.size)return;
 if(globalThis.navigator?.onLine===false)return;
 const now=Date.now();if(now<kazuDiagRetryAt){kazuScheduleDiagnostics();return;}
 if(now-kazuDiagWindow>=60000){kazuDiagWindow=now;kazuDiagSent=0;}
 const entries=[...kazuDiagQueue.entries()].slice(0,Math.min(10,Math.max(0,20-kazuDiagSent)));
 if(!entries.length){kazuScheduleDiagnostics(Math.max(1000,kazuDiagWindow+60000-now));return;}
 const events=entries.map(([,e])=>({...e})),epoch=kazuDiagEpoch;
 kazuDiagInFlight=true;kazuDiagSent+=events.length;
 let acknowledged=false,retryable=false;
 try{
  await kazuSendDiagnosticBatch(events);acknowledged=true;
  if(epoch===kazuDiagEpoch&&kazuDiagnosticsEnabled()){
   for(let i=0;i<entries.length;i++){const key=entries[i][0],current=kazuDiagQueue.get(key);if(!current)continue;if(current.count<=events[i].count)kazuDiagQueue.delete(key);else current.count-=events[i].count;}
   kazuDiagRetryAt=0;
  }
 }catch(error){
  // An unreadable response may still have reached GAS. Keep the batch but do
  // not immediately repeat it: the current receiver has no idempotency key.
  retryable=error?.retryable===true;kazuDiagRetryAt=Date.now()+60000;
 }finally{
  kazuDiagInFlight=false;kazuSaveDiagnostics();
  if(acknowledged||retryable)kazuScheduleDiagnostics(retryable?60000:4000);
 }
}
export function kazuReportError(error,details={}){
 try{kazuClearMusicCachesOnError(error)}catch{}
 try{if(typeof window==="undefined"||!kazuDiagnosticsEnabled())return;kazuRestoreDiagnostics();const e=kazuDiagnosticRecord(error,details);if(!e)return;
 const key=kazuDiagKey(e),old=kazuDiagQueue.get(key);
 if(old)old.count=Math.min(1000,old.count+1);else if(kazuDiagQueue.size<10)kazuDiagQueue.set(key,e);
 kazuSaveDiagnostics();kazuScheduleDiagnostics();}catch{}
}
export async function kazuTestDiagnostics(event){
 if(kazuDiagTesting)return;
 if(!kazuDiagnosticsEnabled()){globalThis.alert?.("エラー診断が停止されています。自動送信の停止を解除してからテストしてください。");return;}
 kazuDiagTesting=true;const button=event?.currentTarget;if(button)button.disabled=true;
 try{
  const result=await kazuSendDiagnosticBatch([kazuDiagnosticRecord({code:"TEST"},{operation:"test",page:"settings",transport:"none"})]);
  globalThis.alert?.("通信成功：GASから "+result.saved+" 件の保存完了応答が返りました。");
  kazuDiagRetryAt=0;kazuRestoreDiagnostics();kazuScheduleDiagnostics(100);
 }catch(error){
  const message=String(error?.message||"");
  const known=/^(?:HTTP \d{3}|invalid_payload|invalid_json|invalid_batch|invalid_event|busy|not_configured|rate_limited|missing_sheet|sheet_limit|write_failed|invalid_response)$/.test(message);
  globalThis.alert?.("保存確認に失敗："+(known?message:"GASの応答を確認できません。公開設定・通信・CORSを確認してください。"));
 }finally{kazuDiagTesting=false;if(button)button.disabled=false;}
}
export function kazuReportApiError(error,proxyUrl,proxyTransport){kazuReportError(error,{operation:kazuDiagnosticApiOperation(error?.url),transport:proxyUrl?(proxyTransport==="jsonp"?"jsonp":"fetch"):"direct"});return error;}
export function kazuInstallDiagnostics(app,readRoute){
 if(typeof window==="undefined")return;
 kazuDiagRouteReader=typeof readRoute==="function"?readRoute:null;
 const previous=app.config.errorHandler;
 app.config.errorHandler=(e,instance,info)=>{kazuReportError(e,kazuDiagnosticVueContext(instance));if(previous)previous(e,instance,info);else console.error(e);};
 window.addEventListener("error",e=>{const t=e.target;if(t?.tagName==="VIDEO"||t?.tagName==="AUDIO"){const n=Number(t.error?.code);if(n!==1)kazuReportError({code:({2:"MEDIA_NETWORK",3:"MEDIA_DECODE",4:"MEDIA_UNSUPPORTED"})[n]||"MEDIA_ERROR"},{operation:"media"});}else if(t?.tagName==="IMG"){kazuClearMusicCachesOnError({code:"IMAGE_LOAD_ERROR"});}else if(e.error)kazuReportError(e.error,{operation:"runtime"});},true);
 window.addEventListener("unhandledrejection",e=>kazuReportError(e.reason,{operation:"runtime"}));
 kazuRestoreDiagnostics();kazuScheduleDiagnostics();
 window.addEventListener("online",()=>{kazuDiagRetryAt=0;kazuScheduleDiagnostics(100);});
 window.addEventListener("pagehide",()=>{kazuSaveDiagnostics();void kazuFlushDiagnostics();});
}
