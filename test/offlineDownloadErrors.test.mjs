import test from "node:test";
import assert from "node:assert/strict";
import {resolveOfflineMedia,fetchStandardOfflineFile,explainOfflineFetchError} from "../src/services/media/offlineDownloadQueue.js";
test("refreshes provider-issued URLs and respects explicit denial",async()=>{
 const signal=new AbortController().signal;
 await resolveOfflineMedia("abcdefghijk",signal,async(id,opts)=>{assert.equal(opts.forceRefresh,true);return {}},()=>({url:"https://media.example/video.mp4"}));
 await assert.rejects(resolveOfflineMedia("abcdefghijk",signal,async()=>({downloadAllowed:false}),()=>{throw Error("must not select")}),{code:"DENIED"});
});
test("network failures, HTTP refusals and offline are distinct",async()=>{
 const signal=new AbortController().signal,media={url:"https://media.example/video.mp4"};
 await assert.rejects(fetchStandardOfflineFile(media,signal,()=>{},async(url,opts)=>{assert.equal(opts.mode,"cors");assert.equal(opts.credentials,"same-origin");throw TypeError("Failed to fetch")}),{code:"MEDIA_NETWORK"});
 await assert.rejects(fetchStandardOfflineFile(media,signal,()=>{},async()=>({status:403,ok:false})),{code:"DENIED"});
 await assert.rejects(fetchStandardOfflineFile(media,signal,()=>{},async()=>({status:429,ok:false})),{code:"HTTP_429"});
 assert.equal(explainOfflineFetchError(new Error(),false).code,"OFFLINE");
});
