import test from "node:test";
import assert from "node:assert/strict";
import {createOfflineDownloadQueue,offlineDownloadDenied} from "../src/services/media/offlineDownloadQueue.js";
test("downloads continue independently of page listeners and limit parallel transfers",async()=>{
 let release;const pending=new Promise(r=>release=r);const saved=[],started=[];
 const q=createOfflineDownloadQueue({resolveMedia:async id=>{started.push(id);return {url:id}},fetchMedia:async(media,signal,progress)=>{progress(10,100);await pending;return {size:100}},saveMedia:async(file,meta)=>saved.push(meta.videoId),readSaved:async()=>null});
 const unsubscribe=q.subscribe(()=>{});
 const ids=["abcdefghijk","12345678901","lmnopqrstuv"];
 ids.forEach(videoId=>q.enqueue({videoId}));q.enqueue({videoId:ids[0]});
 await new Promise(r=>setTimeout(r,0));assert.equal(started.length,2);
 assert.equal(q.snapshot().find(j=>j.id===ids[2]).state,"queued");
 unsubscribe();release();
 await new Promise(r=>setTimeout(r,0));assert.equal(saved.length,3);
 assert.ok(q.snapshot().every(j=>j.state==="done"));
});
test("explicit denial and DRM are respected",()=>{
 assert.ok(offlineDownloadDenied({downloadAllowed:false}));
 assert.ok(offlineDownloadDenied({hasDrm:true}));
});
