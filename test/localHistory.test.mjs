import test from 'node:test';
import assert from 'node:assert/strict';
import {HISTORY_STORAGE_KEY,addVideoToHistory,getHistoryVideos,getHistoryCount,removeVideoFromHistory,clearHistory,initDB} from '../src/services/storage/historyManager.js';
function setup(t,legacy=[]){
 const oldStorage=globalThis.localStorage,oldDB=globalThis.indexedDB,map=new Map();
 globalThis.localStorage={getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
 globalThis.indexedDB={open(){const request={};queueMicrotask(()=>{request.result={close(){},transaction(){return {objectStore(){return {getAll(){const read={};queueMicrotask(()=>{read.result=legacy;read.onsuccess?.();});return read;}};}};}};request.onsuccess?.();});return request;}};
 t.after(()=>{if(oldStorage===undefined)delete globalThis.localStorage;else globalThis.localStorage=oldStorage;if(oldDB===undefined)delete globalThis.indexedDB;else globalThis.indexedDB=oldDB;});
 return map;
}
test('watch history is localStorage metadata, with no TTL or age/count eviction',async t=>{
 const map=setup(t);
 for(let i=0;i<180;i++)await addVideoToHistory({id:'v'+i,title:'Video '+i});
 assert.equal(JSON.parse(map.get(HISTORY_STORAGE_KEY)).records.length,180);
 t.mock.method(Date,'now',()=>Date.UTC(2090,0,1));
 assert.equal((await getHistoryVideos()).length,180);
 assert.equal((await getHistoryVideos()).find(row=>row.id==='v0').title,'Video 0');
 assert.equal(await getHistoryCount(),180);
});
test('existing IndexedDB metadata migrates into localStorage without replacing new records or restoring removed entries',async t=>{
 const map=setup(t,[{id:'abcdefghijk',title:'Old title',timestamp:1},{id:'12345678901',title:'Legacy record',timestamp:2},{id:'zzzzzzzzzzz',title:'Deleted record',timestamp:3}]);
 await addVideoToHistory({id:'abcdefghijk',title:'New title'});
 await removeVideoFromHistory('zzzzzzzzzzz');
 const rows=await getHistoryVideos();
 assert.equal(rows.length,2);assert.equal(rows.find(x=>x.id==='abcdefghijk').title,'New title');
 assert.equal(rows.find(x=>x.id==='12345678901').title,'Legacy record');
 assert.equal(JSON.parse(map.get(HISTORY_STORAGE_KEY)).migrated,true);
 await clearHistory();await initDB();assert.equal(await getHistoryCount(),0);
});
test('clearing history during migration prevents old IndexedDB records from reappearing',async t=>{
 setup(t,[{id:'abcdefghijk',title:'Old'}]);const migrating=initDB();await clearHistory();await migrating;assert.equal(await getHistoryCount(),0);
});
