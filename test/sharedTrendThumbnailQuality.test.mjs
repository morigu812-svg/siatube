import test from "node:test";
import assert from "node:assert/strict";
import { kazuThumbnailWidth, kazuRankThumbnailSet } from "../src/services/media/thumbnailQuality.js";
import { applySharedTrendThumbnails, loadSharedTrendData } from "../src/services/media/sharedTrendData.js";
import { normalizeSearchItem } from "../src/services/api/siatubeAdapters.js";
const png="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j1eoAAAAASUVORK5CYII=";
const high={url:"https://images.example/high.jpg",width:1280};
const low={url:png,width:120};
const exact={url:"data:image/jpeg;base64,/9j/2Q==",width:320,height:180};
const trend={trending:[{id:"abcdefghijk",thumbnails:{standard:exact}}],music:[],gaming:[]};
test("actual embedded dimensions override inflated API metadata; all sources remain",()=>{
  assert.equal(kazuThumbnailWidth({url:png,width:320}),1);
  const result=kazuRankThumbnailSet([low,high]);
  assert.equal(result.standard.url,high.url);
  assert.equal(result.candidates[1].url,png);
});
test("share the exact trend JPEG only for a matching video, without reducing higher quality",()=>{
  const item=normalizeSearchItem({type:"video",videoId:"abcdefghijk",thumbnails:[low]});
  assert.equal(applySharedTrendThumbnails([item],trend)[0].thumbnails.standard.url,exact.url);
  const better=normalizeSearchItem({type:"video",videoId:"abcdefghijk",thumbnails:[low,high]});
  assert.equal(applySharedTrendThumbnails([better],trend)[0].thumbnails.standard.url,high.url);
  assert.equal(applySharedTrendThumbnails([{...item,id:"lmnopqrstuv",videoId:"lmnopqrstuv"}],trend)[0].thumbnails.standard.url,png);
});
test("home and search share a single in-flight request and cached snapshot",async()=>{
  let count=0;
  const fetchImpl=async()=>{count++;return {ok:true,json:async()=>trend}};
  const [a,b]=await Promise.all([loadSharedTrendData(fetchImpl),loadSharedTrendData(fetchImpl)]);
  assert.equal(count,1);assert.equal(a,b);
  assert.equal(await loadSharedTrendData(fetchImpl),a);assert.equal(count,1);
});


test("search only inspects thumbnail bytes for matching trend rows",()=>{
 let unmatchedReads=0;
 const irrelevant={id:"xxxxxxxxxxx",get thumbnails(){unmatchedReads++;throw Error("unnecessary thumbnail processing")}};
 const item=normalizeSearchItem({type:"video",videoId:"abcdefghijk",thumbnails:[low]});
 const result=applySharedTrendThumbnails([item],{trending:[irrelevant,trend.trending[0]],music:[irrelevant]});
 assert.equal(unmatchedReads,0);assert.equal(result[0].thumbnails.standard.url,exact.url);
});
