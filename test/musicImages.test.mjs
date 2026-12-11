import test from "node:test";
import assert from "node:assert/strict";
import {musicVideoRows,musicThumbnailSources,musicAvatarSources,advanceMusicImage,hydrateMusicAvatars,failMusicAvatar} from "../src/services/media/musicMode.js";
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

test("real trend avatar URL and genuine WebP bytes survive MIME normalization and image errors",async()=>{
 const fixture={"id":"Qkfdl-udUxA","title":"BE:FIRST / Dance on Christmas -Music Video-","channel":"BE:FIRST Official","channelId":"UCi_AquB9uaI3-9xXkuWG7IQ","channelIcon":"https://yt3.ggpht.com/r39wW3NpUcuegrr4Dx5W3Cc47vdfqHv6AQJplBYZ1cV4Wzd6nrJh5JjuqFjAd29xVcK3EOP8AQ=s80"};
 const row=musicVideoRows([fixture])[0];
 assert.equal(row.avatar,fixture.channelIcon);
 assert.equal(failMusicAvatar(row,fixture.channelIcon),true);
 const data="data:image/png;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA";
 let calls=0;
 await hydrateMusicAvatars([row],async()=>({avatar:fixture.channelIcon}),async()=>{calls++;return {author:{thumbnail:data}}},{aborted:false});
 assert.equal(calls,1);assert.match(row.avatar,/^data:image\/webp;base64,/);
});
test("avatar enrichment respects provider denials",async()=>{
 const row=musicVideoRows([{id:"12345678901",title:"MV",channelId:"UC"+"d".repeat(22)}])[0];
 let calls=0;await hydrateMusicAvatars([row],async()=>{throw {status:403}},async()=>{calls++;return {}},{aborted:false});
 assert.equal(calls,0);assert.equal(row.avatar,"");
});
