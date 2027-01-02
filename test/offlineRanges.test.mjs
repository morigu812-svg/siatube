import test from 'node:test';
import assert from 'node:assert/strict';
import {fetchStandardOfflineFile,selectOfflineMuxedMp4} from '../src/services/media/offlineDownloadQueue.js';
import {normalizeDownloadStreams} from '../src/services/api/siatubeAdapters.js';
const media={url:'https://example.org/file.mp4',ext:'mp4'};
const fetchFile=fetch=>fetchStandardOfflineFile(media,new AbortController().signal,()=>{},fetch);
const part=(body,range)=>new Response(body,{status:206,headers:{'Content-Range':'bytes '+range,'Content-Type':'video/mp4'}});
test('assemble successive partial responses and keep all bytes',async()=>{
 let n=0;
 const file=await fetchFile(async(_,opts)=>{
   if(!n++)return part('0000ftyp','0-7/16');
   assert.equal(opts.headers.Range,'bytes=8-');
   return part('isom1234','8-15/16');
 });
 assert.equal(await file.text(),'0000ftypisom1234');
});
test('reject gaps, truncated segments and changed lengths',async()=>{
 for(const range of ['9-15/16','8-15/17','8-14/16']){
   let n=0;
   await assert.rejects(fetchFile(async()=>n++?part('isom1234',range):part('0000ftyp','0-7/16')),/分割/);
 }
});
test('read known length MP4 when the browser lacks streaming response support',async()=>{
 const file=await fetchFile(async()=>({ok:true,status:200,headers:new Headers({'Content-Length':'12'}),arrayBuffer:async()=>new TextEncoder().encode('0000ftypisom').buffer}));
 assert.equal(file.size,12);
});
test('use muxed group for missing format flags but respect negative flags',()=>{
 const select=x=>selectOfflineMuxedMp4({streams:{muxed:[{...media,...x}]}},normalizeDownloadStreams);
 assert.equal(select({}).url,media.url);
 for(const x of [{hasAudio:false},{downloadAllowed:false},{hasDrm:true},{acodec:'none'}])assert.equal(select(x),null);
});
