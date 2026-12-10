import test from "node:test";
import assert from "node:assert/strict";
import { createShortsPreloader } from "../src/services/media/shortsPreload.js";
test("next stream reused once",async()=>{
 let calls=0;const p=createShortsPreloader({"1":async id=>{calls++;return id}});
 p.prime("1","abcdefghijk");assert.equal(await p.take("1","abcdefghijk",{},()=>{throw Error("duplicate")}),"abcdefghijk");
 assert.equal(calls,1);assert.equal(await p.take("1","abcdefghijk",{},async()=>42),42);
});
test("failed preload uses ordinary fetch",async()=>{
 const p=createShortsPreloader({mp4:async()=>{throw Error("network")}});
 p.prime("mp4","abcdefghijk");assert.equal(await p.take("mp4","abcdefghijk",{},async()=>42),42);
});
