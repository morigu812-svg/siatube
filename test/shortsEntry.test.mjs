import test from "node:test";
import assert from "node:assert/strict";
import {createAmbientTapCounter,guardShortsEntry,enterShortsFromSettings} from "../src/router/shortsEntry.js";
test("exactly five taps and reset on close",()=>{
 const counter=createAmbientTapCounter();
 for(let i=0;i<4;i++)assert.equal(counter.tap(),false);
 assert.equal(counter.tap(),true);
 counter.tap();counter.reset();
 for(let i=0;i<4;i++)assert.equal(counter.tap(),false);
 assert.equal(counter.tap(),true);
});
test("shorts route requires a one-time settings entry",async()=>{
 assert.deepEqual(guardShortsEntry({name:"Shorts"}),{name:"Home",replace:true});
 let result;
 await enterShortsFromSettings({currentRoute:{value:{name:"Home"}},push:async to=>{result=guardShortsEntry(to)}});
 assert.equal(result,true);
 assert.deepEqual(guardShortsEntry({name:"Shorts"}),{name:"Home",replace:true});
});
