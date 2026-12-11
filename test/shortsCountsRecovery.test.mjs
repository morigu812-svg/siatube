import test from "node:test";
import assert from "node:assert/strict";
import {shortViewCount,rankShorts,qualifyShorts,nextShortsSearch,updateShortsSearch} from "../src/services/media/shortsFeed.js";
test("recognizes confirmed shorts and structured view counts without mistaking dates or ordinary videos",()=>{
 assert.equal(shortViewCount({raw:"",short:{runs:[{text:"1.5"},{text:"万回視聴"}]}}),15000);
 assert.equal(shortViewCount("視聴回数：１２，３４５回"),12345);
 assert.equal(shortViewCount("2日前"),0);
 const result={items:[{type:"video",contentType:"short",videoId:"abcdefghijk",viewCounts:{full:{simpleText:"1.2万回視聴"}}},{type:"video",videoId:"12345678901",views:999999},{type:"shorts",items:[{videoId:"lmnopqrstuv",metadataRows:[["2万回視聴","1日前"]]}]},{type:"video",url:"https://www.youtube.com/shorts/zzzzzzzzzzz",views:"100K views"},{type:"short",videoId:"aaaaaaaaaaa",views:"9,999"},{type:"short",videoId:"bbbbbbbbbbb"}]};
 assert.deepEqual(rankShorts(result,new Set(),10000).map(x=>x.id),["zzzzzzzzzzz","lmnopqrstuv","abcdefghijk"]);
});
test("missing counts are verified by detail metadata, never assumed",async()=>{
 const candidates=rankShorts({shorts:[{videoId:"bbbbbbbbbbb"},{videoId:"ccccccccccc"},{videoId:"ddddddddddd"}]});
 let calls=0;const cache=new Map(),budget={remaining:2};
 const selected=await qualifyShorts(candidates,10000,async id=>{calls++;return {views:id==="bbbbbbbbbbb"?"1.4万回視聴":"9,999"}},cache,budget);
 assert.equal(calls,2);
 assert.deepEqual(selected.map(x=>x.id),["bbbbbbbbbbb"]);
 assert.equal((await qualifyShorts(candidates,10000,async()=>{throw Error("unused")},cache,{remaining:0})).length,1);
});
test("search rotates between queries and stops repeated continuations",()=>{
 const pos=[{done:false,token:""},{done:false,token:""}],seen=new Set();
 assert.equal(nextShortsSearch(pos,0),0);
 updateShortsSearch(pos,0,"abc",seen);
 assert.equal(nextShortsSearch(pos,1),1);
 updateShortsSearch(pos,1,null,seen);
 assert.equal(nextShortsSearch(pos,1),0);
 updateShortsSearch(pos,0,"abc",seen);
 assert.equal(nextShortsSearch(pos,0),-1);
});
