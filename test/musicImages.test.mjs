import test from "node:test";
import assert from "node:assert/strict";
import {musicVideoRows,musicThumbnailSources,musicAvatarSources,advanceMusicImage,hydrateMusicAvatars} from "../src/services/media/musicMode.js";
test("music selects highest-resolution supplied thumbnail and falls back to public WebP sizes",()=>{
 const row=musicVideoRows([{id:"abcdefghijk",title:"Song Official Music Video",thumbnails:[{url:"https://img.example/low.webp",width:120},{url:"https://img.example/high.webp",width:1920}],author:{thumbnail:[{url:"https://img.example/avatar.jpg"}]}}])[0];
 assert.equal(row.thumbnail,"https://img.example/high.webp");assert.equal(row.avatar,"https://img.example/avatar.jpg");
 assert.equal(advanceMusicImage(row,"thumbnail",row.thumbnail),true);assert.match(row.thumbnail,/maxresdefault\.webp$/);
});
test("missing avatars share channel lookup and existing images are retained",async()=>{
 const channelId="UC"+"c".repeat(22);const rows=musicVideoRows([{id:"abcdefghijk",title:"MV",channelId},{id:"xxxxxxxxxxx",title:"MV",channelId}]);let calls=0;
 await hydrateMusicAvatars(rows,async()=>{calls++;return {avatar:{url:"https://img.example/icon.jpg"}}},null,{aborted:false});
 assert.equal(calls,1);assert.equal(rows[0].avatar,"https://img.example/icon.jpg");assert.equal(rows[1].avatar,rows[0].avatar);
});
