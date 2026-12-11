import test from "node:test";
import assert from "node:assert/strict";
import {shortsQueriesFor,matchesShortsKeyword,rankShorts} from "../src/services/media/shortsFeed.js";
import {offlineVideoRecord,localVideoMime} from "../src/services/storage/offlineVideos.js";
test("topic queries never fall back to unrelated trending searches",()=>{
 assert.ok(shortsQueriesFor("猫").every(q=>q.includes("猫")));
 assert.equal(shortsQueriesFor("").length,4);
 assert.equal(matchesShortsKeyword({title:"犬"},"猫"),false);
 assert.equal(matchesShortsKeyword({title:"ＣＡＴ",searchText:"funny"},"cat funny"),true);
 assert.equal(matchesShortsKeyword({title:"cat"},"cat funny"),false);
});
test("offline records describe actual local files",()=>{
 const file={name:"clip.mp4",size:1024,type:"video/mp4"};
 const row=offlineVideoRecord(file,{videoId:"abcdefghijk",title:"Clip"},123,"unused");
 assert.equal(row.id,"video:abcdefghijk");assert.equal(row.size,1024);
 assert.equal(localVideoMime({name:"bad.exe",size:10,type:"application/octet-stream"}),"");
 assert.throws(()=>offlineVideoRecord({name:"empty.mp4",size:0,type:"video/mp4"}));
});
