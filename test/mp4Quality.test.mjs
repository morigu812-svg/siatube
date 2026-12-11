import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeMp4Quality, loadMp4Quality, saveMp4Quality } from "../src/services/storage/mp4Quality.js";
import { selectMp4DownloadCandidates } from "../src/services/api/siatubeAdapters.js";
const mk=(height,url,extra={})=>({mediaType:"muxed",ext:"mp4",height,streamUrl:"https://media.example/"+url+".mp4",...extra});
test("MP4 quality is independent and defaults to 360p",()=>{
  const map=new Map();const storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)};
  assert.equal(loadMp4Quality(storage),"360p");
  assert.equal(saveMp4Quality("720p",storage),"720p");
  assert.equal(loadMp4Quality(storage),"720p");
  assert.equal(saveMp4Quality("auto",storage),"auto");
  assert.equal(loadMp4Quality(storage),"auto");
  assert.equal(normalizeMp4Quality("1080p"),"360p");
});
test("720p only accepts audio-and-video MP4; automatic tries 720p before 360p",()=>{
  const data={streams:{muxed:[mk(360,"sd"),mk(720,"hd"),mk(720,"hd2"),mk(720,"silent",{hasAudio:false}),mk(720,"drm",{hasDrm:true}),mk(720,"hls",{isM3u8:true}),mk(720,"webm",{ext:"webm"}),mk(1080,"fhd")],videoOnly:[mk(720,"separate",{mediaType:"video_only"})]}};
  const urls=q=>selectMp4DownloadCandidates(data,q).map(f=>f.url);
  assert.deepEqual(urls("360p"),["https://media.example/sd.mp4"]);
  assert.deepEqual(urls("720p"),["https://media.example/hd.mp4","https://media.example/hd2.mp4"]);
  assert.deepEqual(urls("auto"),[...urls("720p"),...urls("360p")]);
  const sd={streams:{muxed:[mk(360,"sd")]}};
  assert.deepEqual(selectMp4DownloadCandidates(sd,"720p"),[]);
  assert.equal(selectMp4DownloadCandidates(sd,"auto")[0].url,"https://media.example/sd.mp4");
});


test("Music defaults to 720p and preserves explicit MP4 quality preferences",()=>{
  const previousDocument=globalThis.document;
  globalThis.document={documentElement:{getAttribute:key=>key==="data-kazu-edition"?"music":null}};
  try {
    const map=new Map(),storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)};
    assert.equal(loadMp4Quality(storage),"720p");
    assert.equal(loadMp4Quality({getItem(){throw Error("unavailable")}}),"720p");
    saveMp4Quality("360p",storage);
    assert.equal(loadMp4Quality(storage),"360p");
    saveMp4Quality("auto",storage);
    assert.equal(loadMp4Quality(storage),"auto");
  } finally { if(previousDocument===undefined)delete globalThis.document;else globalThis.document=previousDocument; }
});
