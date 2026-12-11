import test from "node:test";
import assert from "node:assert/strict";
import {selectOfflineMuxedMp4,resolveOfflineMedia,explainOfflineApiError} from "../src/services/media/offlineDownloadQueue.js";
const entry=(height,extra={})=>({height,url:"https://media.example/"+height+".mp4",ext:"mp4",hasVideo:true,hasAudio:true,...extra});
const normalize=data=>({muxed:data.streams.muxed});
test("offline prefers 360p and accepts other available muxed MP4 formats",()=>{
 assert.equal(selectOfflineMuxedMp4({streams:{muxed:[entry(720),entry(480),entry(360)]}},normalize).height,360);
 assert.equal(selectOfflineMuxedMp4({streams:{muxed:[entry(720),entry(480)]}},normalize).height,480);
 assert.equal(selectOfflineMuxedMp4({streams:{muxed:[entry(360,{downloadAllowed:false}),entry(480,{hasDrm:true})]}},normalize),null);
 assert.equal(selectOfflineMuxedMp4({downloadAllowed:false,streams:{muxed:[entry(360)]}},normalize),null);
});
test("offline metadata request allows preparation time and distinguishes denial and rate limiting",async()=>{
 let timeout;await resolveOfflineMedia("abcdefghijk",new AbortController().signal,async(id,opts)=>{timeout=opts.timeout;return {}},()=>entry(360));
 assert.equal(timeout,120000);
 assert.equal(explainOfflineApiError({status:429}).code,"HTTP_429");
 assert.equal(explainOfflineApiError({status:403}).code,"DENIED");
});
