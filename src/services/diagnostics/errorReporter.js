const KAZU_DIAGNOSTIC_VERSION="2.2.43";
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
const kazuDiagQueue=new Map();let kazuDiagTimer=null,kazuDiagWindow=0,kazuDiagSent=0;
export function kazuSetDiagnosticsEnabled(on){kazuDiagSessionPreference=Boolean(on);try{globalThis.localStorage?.setItem(KAZU_DIAG_OPT_OUT,on?"0":"1");}catch{}if(!on){kazuDiagQueue.clear();if(kazuDiagTimer!==null)clearTimeout(kazuDiagTimer);kazuDiagTimer=null;}}
function kazuDiagPage(path=globalThis.location?.pathname||""){return kazuDiagEnum(String(path).split("/").filter(Boolean)[0]||"home",KAZU_DIAG_PAGES,"other");}
export function kazuDiagnosticApiOperation(url){const segment=/^https?:\/\/[^/?#]+\/api\/([a-z_]+)(?:[/?#]|$)/i.exec(String(url||""))?.[1];return segment==="__guard"?"guard":kazuDiagEnum(segment,KAZU_DIAG_OPS,"api");}
export function kazuDiagnosticRecord(error,{operation="runtime",transport="none",page=kazuDiagPage()}={}){
 if(error?.name==="AbortError"||["ABORTED","VALIDATION_ERROR"].includes(error?.code))return null;
 const status=Number(error?.status),code=kazuDiagEnum(error?.code,KAZU_DIAG_CODES,kazuDiagEnum(error?.name,KAZU_DIAG_CODES,"Error"));
 return {version:KAZU_DIAGNOSTIC_VERSION,page:kazuDiagEnum(page,KAZU_DIAG_PAGES,"other"),operation:kazuDiagEnum(operation,KAZU_DIAG_OPS,"runtime"),code,status:Number.isInteger(status)&&status>=400&&status<=599?status:0,transport:kazuDiagEnum(transport,KAZU_DIAG_TRANSPORTS,"none"),count:1};
}
function kazuFlushDiagnostics(){
 if(kazuDiagTimer!==null)clearTimeout(kazuDiagTimer);kazuDiagTimer=null;
 if(!kazuDiagnosticsEnabled()){kazuDiagQueue.clear();return;}
 if(!kazuDiagQueue.size)return;
 const now=Date.now();if(now-kazuDiagWindow>=60000){kazuDiagWindow=now;kazuDiagSent=0;}
 const events=[...kazuDiagQueue.values()].slice(0,Math.min(10,Math.max(0,20-kazuDiagSent)));kazuDiagQueue.clear();
 if(!events.length)return;kazuDiagSent+=events.length;
 try{void fetch(KAZU_ERROR_LOG_ENDPOINT,{method:"POST",mode:"no-cors",credentials:"omit",referrerPolicy:"no-referrer",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify({schema:1,events}),keepalive:true}).catch(()=>{});}catch{}
}
export function kazuReportError(error,details={}){
 try{if(typeof window==="undefined"||!kazuDiagnosticsEnabled())return;const e=kazuDiagnosticRecord(error,details);if(!e)return;
 const key=JSON.stringify([e.version,e.page,e.operation,e.code,e.status,e.transport]),old=kazuDiagQueue.get(key);
 if(old)old.count=Math.min(1000,old.count+1);else if(kazuDiagQueue.size<10)kazuDiagQueue.set(key,e);
 if(kazuDiagTimer===null)kazuDiagTimer=setTimeout(kazuFlushDiagnostics,4000);}catch{}
}
export function kazuReportApiError(error,proxyUrl,proxyTransport){kazuReportError(error,{operation:kazuDiagnosticApiOperation(error?.url),transport:proxyUrl?(proxyTransport==="jsonp"?"jsonp":"fetch"):"direct"});return error;}
export function kazuInstallDiagnostics(app){
 if(typeof window==="undefined")return;
 const previous=app.config.errorHandler;
 app.config.errorHandler=(e,instance,info)=>{kazuReportError(e,{operation:"vue"});if(previous)previous(e,instance,info);else console.error(e);};
 window.addEventListener("error",e=>{const t=e.target;if(t?.tagName==="VIDEO"||t?.tagName==="AUDIO"){const n=Number(t.error?.code);if(n!==1)kazuReportError({code:({2:"MEDIA_NETWORK",3:"MEDIA_DECODE",4:"MEDIA_UNSUPPORTED"})[n]||"MEDIA_ERROR"},{operation:"media"});}else if(e.error)kazuReportError(e.error,{operation:"runtime"});},true);
 window.addEventListener("unhandledrejection",e=>kazuReportError(e.reason,{operation:"runtime"}));
 window.addEventListener("pagehide",kazuFlushDiagnostics);
}
