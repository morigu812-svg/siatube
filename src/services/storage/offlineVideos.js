// Only user-selected, authorized local files are imported. No remote extraction.
const KAZU_OFFLINE_DB="kazuOfflineVideosV1";
export function localVideoMime(file){
  const ext=String(file?.name||"").toLowerCase().split(".").pop();
  const formats={mp4:"video/mp4",m4v:"video/mp4",webm:"video/webm",mov:"video/quicktime",ogv:"video/ogg"};
  const type=String(file?.type||"").toLowerCase();
  if(!file||!Number.isFinite(file.size)||file.size<=0)return "";
  if(/^video\/(?:mp4|webm|quicktime|ogg|x-m4v)$/.test(type))return type;
  return (!type||type==="application/octet-stream")?formats[ext]||"":"";
}
export function offlineVideoRecord(file,metadata={},now=Date.now(),localId=""){
  const mime=localVideoMime(file);
  if(!mime)throw new Error("MP4・WebM・MOVなどの動画ファイルを選択してください。");
  const videoId=/^[A-Za-z0-9_-]{11}$/.test(metadata.videoId||"")?metadata.videoId:"";
  const id=videoId?"video:"+videoId:"local:"+localId;
  if(!videoId&&!localId)throw new Error("ファイルIDを生成できませんでした。");
  return {id,videoId,title:String(metadata.title||file.name||"動画").slice(0,240),author:String(metadata.author||"").slice(0,160),name:String(file.name||"video"),size:file.size,mime,savedAt:now};
}
function openKazuOfflineDb(){
  return new Promise((resolve,reject)=>{
    if(!globalThis.indexedDB){reject(new Error("このブラウザでは端末内保存が利用できません。"));return}
    const req=globalThis.indexedDB.open(KAZU_OFFLINE_DB,1);
    req.onupgradeneeded=()=>{const db=req.result;db.createObjectStore("videos",{keyPath:"id"});db.createObjectStore("media")};
    req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);req.onblocked=()=>reject(new Error("別のタブを閉じて再試行してください。"));
  });
}
async function offlineTransaction(stores,mode,action){
  const db=await openKazuOfflineDb();
  try{return await new Promise((resolve,reject)=>{
    const tx=db.transaction(stores,mode);let request;
    tx.oncomplete=()=>resolve(request?.result);
    tx.onerror=()=>reject(tx.error||request?.error||new Error("端末内保存に失敗しました。"));
    tx.onabort=()=>reject(tx.error||new Error("保存処理が中断されました。"));
    try{request=action(tx)}catch(error){try{tx.abort()}catch{}reject(error)}
  })}finally{db.close()}
}
function announceOfflineChange(){try{globalThis.window?.dispatchEvent(new Event("kazu-offline-library-changed"))}catch{}}
export async function saveLocalOfflineVideo(file,metadata={}){
  const id=globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
  const record=offlineVideoRecord(file,metadata,Date.now(),id);
  const blob=file.type===record.mime?file:new Blob([file],{type:record.mime});
  const write=value=>offlineTransaction(["videos","media"],"readwrite",tx=>{tx.objectStore("videos").put(record);return tx.objectStore("media").put(value,record.id)});
  try{await write(blob)}catch(error){
    if(!["DataCloneError","UnknownError","DataError"].includes(error?.name))throw error;
    await write({bytes:await blob.arrayBuffer(),mime:record.mime});
  }
  announceOfflineChange();return record;
}
export async function listLocalOfflineVideos(){
  const rows=await offlineTransaction(["videos"],"readonly",tx=>tx.objectStore("videos").getAll());
  return (rows||[]).sort((a,b)=>b.savedAt-a.savedAt);
}
export async function readLocalOfflineVideo(id){
  const value=await offlineTransaction(["media"],"readonly",tx=>tx.objectStore("media").get(id));
  return value?.bytes instanceof ArrayBuffer?new Blob([value.bytes],{type:value.mime}):value;
}
export async function deleteLocalOfflineVideo(id){
  await offlineTransaction(["videos","media"],"readwrite",tx=>{tx.objectStore("videos").delete(id);return tx.objectStore("media").delete(id)});
  announceOfflineChange();
}
