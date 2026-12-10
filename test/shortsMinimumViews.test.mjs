import test from "node:test";
import assert from "node:assert/strict";
import { loadShortsMinimumViews, saveShortsMinimumViews, normalizeShortsMinimumViews } from "../src/services/storage/shortsMinimumViews.js";
import { rankShorts } from "../src/services/media/shortsFeed.js";
test("minimum is stored as exact views and defaults to unlimited",()=>{
 const data=new Map(), storage={getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value)};
 assert.equal(loadShortsMinimumViews(storage),0);
 assert.equal(saveShortsMinimumViews(10*10000,storage),100000);
 assert.equal(loadShortsMinimumViews(storage),100000);
 assert.equal(normalizeShortsMinimumViews(-1),0);
 assert.equal(normalizeShortsMinimumViews("invalid"),0);
});
test("inclusive threshold excludes unknown and lower counts",()=>{
 const rows=[{type:"short",id:"abcdefghijk",viewCount:"9.9万"},{type:"short",id:"12345678901",viewCount:"10万"},{type:"short",id:"lmnopqrstuv",viewCounts:{raw:"",short:"1.5M"}},{type:"short",id:"zzzzzzzzzzz"},{type:"video",id:"aaaaaaaaaaa",viewCount:999999999}];
 assert.deepEqual(rankShorts(rows,new Set(),100000).map(x=>x.id),["lmnopqrstuv","12345678901"]);
 assert.deepEqual(rankShorts(rows,new Set(),1000000).map(x=>x.id),["lmnopqrstuv"]);
 assert.equal(rankShorts(rows).length,4);
 assert.deepEqual(rankShorts(rows,new Set(["lmnopqrstuv"]),100000).map(x=>x.id),["12345678901"]);
});
