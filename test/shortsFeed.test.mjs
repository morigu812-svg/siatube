import test from "node:test";
import assert from "node:assert/strict";
import { shortViewCount, rankShorts, advanceShortCursor } from "../src/services/media/shortsFeed.js";
test("parses numeric and localized view counts",()=>{
  assert.equal(shortViewCount("1.2万 回視聴"),12000);
  assert.equal(shortViewCount("3.5M views"),3500000);
  assert.equal(shortViewCount({raw:"1,234"}),1234);
  assert.equal(shortViewCount(undefined),0);
});
test("only confirmed shorts, deduplicated and ordered by popularity",()=>{
  const rows=[{type:"video",videoId:"abcdefghijk",viewCount:999999},
    {type:"shorts",items:[{videoId:"lmnopqrstuv",viewCount:"1.2万"},{videoId:"12345678901",viewCount:"3万"}]},
    {type:"short",videoId:"12345678901",viewCount:"2万"},
    {type:"short",videoId:"zzzzzzzzzzz",isLive:true}];
  assert.deepEqual(rankShorts(rows).map(x=>x.id),["12345678901","lmnopqrstuv"]);
  assert.deepEqual(rankShorts(rows,new Set(["12345678901"])).map(x=>x.id),["lmnopqrstuv"]);
});
test("continuation advances and detects repeated tokens",()=>{
  const used=new Set();
  let cursor=advanceShortCursor({queryIndex:0,token:""},"abc",used,2);
  assert.deepEqual(cursor,{queryIndex:0,token:"abc"});
  cursor=advanceShortCursor(cursor,"abc",used,2);
  assert.deepEqual(cursor,{queryIndex:1,token:""});
  assert.deepEqual(advanceShortCursor(cursor,null,used,2),{queryIndex:2,token:""});
});
