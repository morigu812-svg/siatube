/** Watch metadata lives in localStorage without TTL or automatic eviction.
 * IndexedDB is read only to migrate earlier releases; never stores new history.
 */
import { storedThumbnailValue, arrayBufferToDataUrl } from '../../utils/imageEncoding.js';
import { resolveThumbnailSource, thumbnailForStorage } from '../network/thumbnailSource.js';
import { removePlaybackProgress, clearPlaybackProgress, readPlaybackProgress } from './playbackProgress.js';
export const HISTORY_STORAGE_KEY='kazu-watch-history-v2';
let migration;
function load(){
  const raw=localStorage.getItem(HISTORY_STORAGE_KEY);
  if(!raw)return {records:[],removed:[],migrated:false};
  const data=JSON.parse(raw);
  if(!data||!Array.isArray(data.records))throw Error('保存された視聴履歴を読み取れませんでした。');
  return {...data,removed:Array.isArray(data.removed)?data.removed:[]};
}
function save(data){
  // A failed write preserves the previous value; never discard old records to
  // silently make room. The caller can surface the actual storage failure.
  localStorage.setItem(HISTORY_STORAGE_KEY,JSON.stringify(data));
}
function thumbnail(value,id){
  const clean=thumbnailForStorage(value);
  if(typeof clean==='string'&&clean.length<=65536)return clean;
  if(/^[\w-]{11}$/.test(id||''))return 'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';
  if(clean instanceof ArrayBuffer&&clean.byteLength<=32768)return arrayBufferToDataUrl(clean);
  return '';
}
function readLegacy(){
  return new Promise(resolve=>{
    if(!globalThis.indexedDB){resolve({complete:false,records:[]});return;}
    let request,finished=false,absent=false;
    const done=(records=[],complete=false)=>{if(finished)return;finished=true;clearTimeout(timer);resolve({records,complete});};
    const timer=setTimeout(()=>done(),2500);
    try{
      request=indexedDB.open('VideoHistory',1);
      request.onupgradeneeded=()=>{absent=true;request.transaction?.abort();};
      request.onerror=()=>done([],absent);
      request.onblocked=()=>done();
      request.onsuccess=()=>{
        const db=request.result;
        if(finished){db.close?.();return;}
        try{
          if(db.objectStoreNames&&!db.objectStoreNames.contains('videos')){db.close();done([],true);return;}
          const tx=db.transaction(['videos'],'readonly'),read=tx.objectStore('videos').getAll();
          read.onsuccess=()=>{const rows=read.result||[];db.close?.();done(rows,true);};
          read.onerror=()=>{db.close?.();done();};
        }catch{db.close?.();done([],absent);}
      };
    }catch{done();}
  });
}
export async function initDB(){
  if(load().migrated)return;
  if(!migration)migration=(async()=>{
    const legacy=await readLegacy(),current=load();
    if(current.migrated)return;
    const records=new Map(current.records.map(row=>[row.id,row])),removed=new Set(current.removed);
    for(const row of legacy.records){
      if(!row?.id||removed.has(row.id)||records.has(row.id))continue;
      records.set(row.id,{id:row.id,title:row.title||row.id,views:row.views||0,authorName:row.authorName||'',description:row.description||'',thumbnail:thumbnail(storedThumbnailValue(row),row.id),timestamp:row.timestamp||0});
    }
    save({...current,records:[...records.values()],migrated:legacy.complete});
  })().finally(()=>{migration=null;});
  return migration;
}
export async function addVideoToHistory(video){
  const data=load(),old=data.records.find(row=>row.id===video.id);
  const row={id:video.id,title:video.title||old?.title||video.id,views:video.views||old?.views||0,authorName:video.author?.name||old?.authorName||'',description:video.description?.run0||old?.description||'',thumbnail:thumbnail(video.thumbnail,video.id)||old?.thumbnail||'',timestamp:Date.now()};
  save({...data,removed:data.removed.filter(id=>id!==video.id),records:[row,...data.records.filter(item=>item.id!==video.id)]});
  return row;
}
export async function getHistoryVideos(){
  await initDB();
  return load().records.slice().sort((a,b)=>b.timestamp-a.timestamp).map(row=>({...row,thumbnail:resolveThumbnailSource(row.thumbnail),progress:readPlaybackProgress(row.id)}));
}
export async function removeVideoFromHistory(id){
  const data=load();save({...data,records:data.records.filter(row=>row.id!==id),removed:[...new Set([...data.removed,id])]});removePlaybackProgress(id);
}
export async function clearHistory(){save({records:[],removed:[],migrated:true});clearPlaybackProgress();}
export async function getHistoryCount(){await initDB();return load().records.length;}
export async function ensureHistoryEntry(video){
  if(!/^[\w-]{11}$/.test(video.id||'')||load().records.some(row=>row.id===video.id))return;
  await addVideoToHistory({...video,author:{name:video.authorName||''}});
}
