import {stream as offlineStreamApi} from "../api/siatubeApi.js";
import {selectMp4Download360 as offlineSelectMp4} from "../api/siatubeAdapters.js";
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
export async function resolveOfflineMedia(id,signal,streamApi,selectMp4){
  const data=await streamApi(id,{signal,forceRefresh:true,retries:0,timeout:30000});
  if(offlineDownloadDenied(data))throw offlineFetchError("DENIED","配信元がこの動画の保存を許可していません。");
  const media=selectMp4(data);
  if(!media||offlineDownloadDenied(media))throw offlineFetchError("UNAVAILABLE","保存可能な360p MP4が提供されていません。");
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
      if(!media?.url||offlineDownloadDenied(media))throw Error("保存可能な標準MP4がありません。");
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
  let response;
  try{response=await fetchImpl(url.href,{signal,mode:"cors",credentials:"same-origin",redirect:"follow"})}
  catch(error){if(signal.aborted)throw error;throw explainOfflineFetchError(error)}
  if(response.type==="opaque")throw offlineFetchError("MEDIA_NETWORK","配信元の応答をブラウザで読み取れません。");
  if(response.status===401||response.status===403)throw offlineFetchError("DENIED","配信元が動画データの取得を拒否しました（HTTP "+response.status+"）。");
  if(response.status!==200||!response.ok)throw offlineFetchError("HTTP_"+response.status,"動画の取得に失敗しました（HTTP "+response.status+"）。");
  const mime=String(response.headers.get("content-type")||"").split(";")[0].trim().toLowerCase();
  if(mime&&!["video/mp4","application/mp4","application/octet-stream"].includes(mime))throw Error("配信元からMP4以外のデータが返されました。");
  const declared=Number(response.headers.get("content-length"));
  const total=Number.isFinite(declared)&&declared>0&&!response.headers.get("content-encoding")?declared:null;
  if(total&&total>maxBytes){await response.body?.cancel();throw Error("動画が保存上限（250MB）を超えています。")}
  const chunks=[];let received=0;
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
  }catch(error){try{await reader.cancel()}catch{}throw error}
  finally{reader.releaseLock()}
  if(!received||(total!==null&&received!==total))throw Error("動画データを最後まで取得できませんでした。");
  const blob=new Blob(chunks,{type:"video/mp4"});
  const prefix=new Uint8Array(await blob.slice(0,12).arrayBuffer());
  if(prefix.length<12||String.fromCharCode(...prefix.slice(4,8))!=="ftyp")throw Error("正常なMP4ファイルではありません。");
  return new File([blob],"video.mp4",{type:"video/mp4"});
}

export const kazuOfflineQueue=createOfflineDownloadQueue({
  resolveMedia:(id,signal)=>resolveOfflineMedia(id,signal,offlineStreamApi,offlineSelectMp4),
  fetchMedia:fetchStandardOfflineFile,
  saveMedia:saveLocalOfflineVideo,
  readSaved:readLocalOfflineVideo
});
