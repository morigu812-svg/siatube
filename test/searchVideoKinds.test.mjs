import test from "node:test";
import assert from "node:assert/strict";
import {splitSearchVideoKinds,searchQueryForKind,mergeSearchRows,createKazuSearchOptions} from "../src/services/media/searchVideoKinds.js";
import {normalizeSearchItems} from "../src/services/api/siatubeAdapters.js";
test("long and Shorts results are separated by explicit metadata, including nested shelves",()=>{
 const data={items:[{type:"video",videoId:"abcdefghijk",title:"Normal",duration:"0:30"},{type:"shorts",videoId:"12345678901",title:"Short",views:"1.2万回視聴"},{type:"shortsShelf",items:[{videoId:"zzzzzzzzzzz",title:"Nested"}]},{type:"channel",channelId:"UCtest"},{type:"playlist",videoId:"yyyyyyyyyyy",playlistId:"PL1"}]};
 const groups=splitSearchVideoKinds(data,normalizeSearchItems);
 assert.deepEqual(groups.long.map(x=>x.id),["abcdefghijk"]);
 assert.deepEqual(groups.short.map(x=>x.id),["12345678901","zzzzzzzzzzz"]);
 assert.equal(groups.short[0].viewCount,12000);
 assert.equal(groups.other.length,2);
 assert.equal(mergeSearchRows(groups.short,groups.short).length,2);
});
test("switching tabs preserves the keyword and requests matching Shorts",()=>{
 assert.equal(searchQueryForKind("猫","long"),"猫");
 assert.equal(searchQueryForKind("猫","short"),"猫 #shorts");
 assert.equal(searchQueryForKind("猫 #shorts","short"),"猫 #shorts");
});
test("the empty filtered page still supports more results",async()=>{
 const calls=[];
 const opt=createKazuSearchOptions(async query=>{calls.push(query);return {items:[],continuationToken:calls.length===1?"next":calls.length===2?"next2":null}},normalizeSearchItems);
 const vm={...opt.data(),searchKind:"short",lastQuery:"猫"};
 for(const [name,fn] of Object.entries(opt.methods))vm[name]=fn.bind(vm);
 await vm.fetchSearchResults("猫");
 assert.equal(calls.length,2);
 assert.equal(vm.continuationToken,"next2");
 await vm.loadMore();
 assert.equal(calls.length,3);
 assert.equal(vm.continuationToken,null);
});
