import {stream as offlineStreamApi} from "../api/siatubeApi.js";
import {normalizeDownloadStreams} from "../api/siatubeAdapters.js";
import {saveLocalOfflineVideo,readLocalOfflineVideo} from "../storage/offlineVideos.js";
// Downloads use the existing standard MP4 download option. No alternate
// proxy, DRM removal, extraction, or bypass of a denied/blocked download.
export function offlineDownloadDenied(data){
  return !!data&&(data.downloadAllowed===false||data.offlineDownloadAllowed===false||data.isDownloadable===false||data.hasDrm===true||data.isDrm===true||data.drm===true);
}
export function offlineFetchError(code,message){
  return Object.assign(new Error(message),{code});
}
export function explainOfflineFetchError(error,online=globalThis.navigator?.onLine){
  if(online===false)return offlineFetchError("OFFLINE","インターネットに接続されていません。接続後に再試行してください。");
  return offlineFetchError("MEDIA_NETWORK","動画URLは取得できましたが、ブラウザから動画データを読み取れませんでした（CORSまたは通信エラー）。");
}
export function selectOfflineMuxedMp4(data,normalize){
  if(offlineDownloadDenied(data)||offlineDownloadDenied(data?.streams))return null;
  const candidates=normalize(data).muxed.filter(item=>{
    if(!item||offlineDownloadDenied(item)||item.isM3u8||!item.hasVideo||!item.hasAudio||item.audioUrl)return false;
    if(!(/^mp4$/i.test(item.ext||"")||/^video\/mp4(?:;|$)/i.test(item.mimeType||"")))return false;
    return /^https:\/\//i.test(item.url||"");
  });
  function height(item){
    if(Number(item.height)>0)return Number(item.height);
    for(const label of [item.resolution,item.formatNote]){
      const match=String(label||"").trim().match(/^(?:\d+\s*x\s*)?(\d+)(?:p)?$/i);
      if(match)return Number(match[1]);
    }
    return 0;
  }
  const score=item=>height(item)===360?0:height(item)>0?Math.abs(height(item)-360)+1:10000;
  return candidates.sort((a,b)=>score(a)-score(b))[0]||null;
}
export function explainOfflineApiError(error){
  const status=Number(error?.status),code=String(error?.code||"").toUpperCase();
  if(status===401||status===403||["PRIVATE","MEMBERS_ONLY","AGE_RESTRICTED","COPYRIGHT_REMOVED","DRM","DENIED"].includes(code))return offlineFetchError("DENIED","配信元が保存用データへのアクセスを拒否しました。"+(status?"（HTTP "+status+"）":""));
  if(status===429||code==="RATE_LIMITED")return offlineFetchError("HTTP_429","配信元の通信制限中です（HTTP 429）。時間をおいて再試行してください。");
  if(code==="TIMEOUT"||status===408)return offlineFetchError("API_TIMEOUT","保存用動画の取得がタイムアウトしました。時間をおいて再試行してください。");
  if(globalThis.navigator?.onLine===false)return offlineFetchError("OFFLINE","インターネットに接続されていません。");
  if(status>=500)return offlineFetchError("HTTP_"+status,"配信元で一時的な障害が発生しています（HTTP "+status+"）。");
  if(code==="UNAVAILABLE"||status===404)return offlineFetchError("UNAVAILABLE","配信元から保存可能な動画データが提供されていません。");
  return offlineFetchError("API_NETWORK","保存用動画情報を取得できませんでした。"+(status?"（HTTP "+status+"）":""));
}
export async function resolveOfflineMedia(id,signal,streamApi,selectMp4){
  if(globalThis.navigator?.onLine===false)throw offlineFetchError("OFFLINE","インターネットに接続されていません。");
  let data;
  try{data=await streamApi(id,{signal,forceRefresh:true,retries:0,timeout:120000});}
  catch(error){if(signal.aborted)throw error;throw explainOfflineApiError(error)}
  if(offlineDownloadDenied(data)||offlineDownloadDenied(data?.streams))throw offlineFetchError("DENIED","配信元がこの動画の保存を許可していません。");
  const media=selectMp4(data);
  if(offlineDownloadDenied(media))throw offlineFetchError("DENIED","配信元がこの動画の保存を許可していません。");
  if(!media)throw offlineFetchError("UNAVAILABLE","保存可能な音声付きMP4が提供されていません。");
  return media;
}
export function offlineDownloadActive(job){
  return !!job&&["queued","requesting","downloading","saving"].includes(job.state);
}
export function createOfflineDownloadQueue({resolveMedia,fetchMedia,saveMedia,readSaved,makeController=()=>new AbortController(),maxConcurrent=2,now=Date.now}){
  const jobs=new Map(),pending=[],listeners=new Set(),controllers=new Map();
  let active=0;
  const snapshot=()=>Array.from(jobs.values(),job=>({...job})).sort((a,b)=>b.createdAt-a.createdAt);
  function notify(){const state=snapshot();for(const listener of listeners){try{listener(state)}catch{}}}
  function change(job,patch){Object.assign(job,patch);notify()}
  function subscribe(listener){listeners.add(listener);listener(snapshot());return ()=>listeners.delete(listener)}
  function enqueue(metadata){
    const id=String(metadata?.videoId||"");
    if(!/^[A-Za-z0-9_-]{11}$/.test(id))throw Error("動画IDが正しくありません。");
    if(metadata.denied)throw Error("この動画のオフライン保存は許可されていません。");
    const previous=jobs.get(id);
    if(offlineDownloadActive(previous))return {...previous};
    const job={id,videoId:id,title:String(metadata.title||id).slice(0,240),author:String(metadata.author||"").slice(0,160),state:"queued",received:0,total:null,error:"",errorCode:"",createdAt:now()};
    jobs.set(id,job);pending.push(job);notify();pump();return {...job};
  }
  function cancel(id){
    const job=jobs.get(id);if(!job||!offlineDownloadActive(job)||job.state==="saving")return false;
    if(job.state==="queued"){const index=pending.indexOf(job);if(index>=0)pending.splice(index,1);change(job,{state:"cancelled"});return true}
    controllers.get(id)?.abort();return true;
  }
  function dismiss(id){if(!offlineDownloadActive(jobs.get(id))){jobs.delete(id);notify()}}
  function pump(){
    while(active<maxConcurrent&&pending.length){const job=pending.shift();if(job.state!=="queued")continue;active++;void run(job).finally(()=>{active--;pump()})}
  }
  async function run(job){
    const controller=makeController(),signal=controller.signal;controllers.set(job.id,controller);
    const ensure=()=>{if(signal.aborted)throw Error("中止しました。")};
    try{
      change(job,{state:"requesting"});
      const existing=await readSaved("video:"+job.id);ensure();
      if(existing?.size){change(job,{state:"done",received:existing.size,total:existing.size});return}
      const media=await resolveMedia(job.videoId,signal);ensure();
      if(!media?.url||offlineDownloadDenied(media))throw offlineFetchError("UNAVAILABLE","保存可能な標準MP4がありません。");
      change(job,{state:"downloading"});
      let last=-Infinity;
      const file=await fetchMedia(media,signal,(received,total)=>{const time=now();if(time-last>=180||received===total){last=time;change(job,{received,total})}});
      ensure();change(job,{state:"saving",received:file.size,total:file.size});
      await saveMedia(file,{videoId:job.videoId,title:job.title,author:job.author});
      change(job,{state:"done"});
    }catch(error){
      change(job,{state:signal.aborted?"cancelled":"error",errorCode:signal.aborted?"":String(error?.code||""),error:signal.aborted?"":error?.name==="QuotaExceededError"?"端末の保存容量が不足しています。":String(error?.message||"保存に失敗しました。")});
    }finally{controllers.delete(job.id)}
  }
  return {enqueue,cancel,dismiss,subscribe,snapshot};
}
export async function fetchStandardOfflineFile(media,signal,onProgress,fetchImpl=globalThis.fetch,maxBytes=250*1024*1024){
  const url=new URL(media.url);
  if(url.protocol!=="https:"||url.username||url.password||offlineDownloadDenied(media)||media.isM3u8)throw Error("保存可能なMP4ではありません。");
  const chunks=[];let received=0,expected=null,etag=null;
  for(let part=0;part<1024;part++){
  let response;
  const headers=received?{Range:'bytes='+received+'-'}:{};
  try{response=await fetchImpl(url.href,{headers,signal,mode:"cors",credentials:"same-origin",redirect:"follow"})}
  catch(error){if(signal.aborted)throw error;throw explainOfflineFetchError(error)}
  if(response.type==="opaque")throw offlineFetchError("MEDIA_NETWORK","配信元の応答をブラウザで読み取れません。");
  if(response.status===401||response.status===403)throw offlineFetchError("DENIED","配信元が動画データの取得を拒否しました（HTTP "+response.status+"）。");
  if(![200,206].includes(response.status)||!response.ok)throw offlineFetchError("HTTP_"+response.status,"動画の取得に失敗しました（HTTP "+response.status+"）。");
  const mime=String(response.headers.get("content-type")||"").split(";")[0].trim().toLowerCase();
  if(mime&&!["video/mp4","application/mp4","application/octet-stream"].includes(mime))throw Error("配信元からMP4以外のデータが返されました。");
  const declared=Number(response.headers.get("content-length"));
  let total=Number.isFinite(declared)&&declared>0&&!response.headers.get("content-encoding")?declared:null;
  let end=null;
  if(response.status===206){
    const range=/^bytes (\d+)-(\d+)\/(\d+)$/i.exec(response.headers.get("content-range")||"");
    const tag=response.headers.get("etag");
    if(!range||+range[1]!==received||+range[2]<received||+range[2]>=+range[3]||
       (expected!==null&&expected!==+range[3])||(etag&&etag!==tag)||response.headers.get("content-encoding")){
      await response.body?.cancel();
      throw Error("配信元の分割データの範囲を確認できませんでした。");
    }
    etag=tag;end=+range[2]+1;total=expected=+range[3];
  }else if(received){await response.body?.cancel();throw Error("動画の続きが取得できませんでした。");}
  if(total&&total>maxBytes){await response.body?.cancel();throw Error("動画が保存上限（250MB）を超えています。")}
  if(!response.body?.getReader&&total&&typeof response.arrayBuffer==="function"){
    const bytes=new Uint8Array(await response.arrayBuffer());
    chunks.push(bytes);received+=bytes.length;onProgress(received,total);
  }else{
  if(!response.body?.getReader){await response.body?.cancel();throw Error("このブラウザではストリーミング保存を利用できません。")}
  const reader=response.body.getReader();
  try{
    while(true){
      const {done,value}=await reader.read();if(done)break;
      if(signal.aborted)throw Error("中止しました。");
      received+=value.byteLength;
      if(received>maxBytes)throw Error("動画が保存上限（250MB）を超えています。");
      chunks.push(value);onProgress(received,total);
    }
  }catch(error){try{await reader.cancel()}catch{}if(signal.aborted||error?.message?.includes("250MB"))throw error;throw explainOfflineFetchError(error)}
  finally{reader.releaseLock()}
  }
  if(end!==null&&received!==end)throw Error("分割データが不完全です。");
  if(end!==null&&received<total)continue;
  if(!received||(total!==null&&received!==total))throw Error("動画データを最後まで取得できませんでした。");
  const blob=new Blob(chunks,{type:"video/mp4"});
  const prefix=new Uint8Array(await blob.slice(0,12).arrayBuffer());
  if(prefix.length<12||String.fromCharCode(...prefix.slice(4,8))!=="ftyp")throw Error("正常なMP4ファイルではありません。");
  return typeof File==="function"?new File([blob],"video.mp4",{type:"video/mp4"}):blob;
  }
  throw Error("分割数が多すぎるため保存できませんでした。");
}

export const kazuOfflineQueue=createOfflineDownloadQueue({
  resolveMedia:(id,signal)=>resolveOfflineMedia(id,signal,offlineStreamApi,data=>selectOfflineMuxedMp4(data,normalizeDownloadStreams)),
  fetchMedia:fetchStandardOfflineFile,
  saveMedia:saveLocalOfflineVideo,
  readSaved:readLocalOfflineVideo
});
