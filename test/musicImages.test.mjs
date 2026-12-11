import test from "node:test";
import assert from "node:assert/strict";
import {normalizeSearchItem} from "../src/services/api/siatubeAdapters.js";
import {musicVideoRows,musicThumbnailSources,musicAvatarSources,advanceMusicImage,hydrateMusicAvatars,failMusicAvatar,createMusicAvatarScheduler} from "../src/services/media/musicMode.js";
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


test("KazuMusic uses the same first API channel icon as KazuTube, including normalized WebP",()=>{
 const raw={videoId:"abcdefghijk",title:"Song MV",channelName:"Artist",channelIcons:[{url:"https://img.example/first.jpg",width:48},{url:"https://img.example/large.webp",width:512}]};
 const tube=normalizeSearchItem(raw),music=musicVideoRows([raw])[0];
 assert.equal(music.avatar,tube.channelIcon);assert.equal(music.avatar,raw.channelIcons[0].url);
 assert.equal(music.avatarSources[1],raw.channelIcons[1].url);
 const embedded="data:image/png;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA";
 const other={...raw,channelIcons:[{url:embedded}]};
 assert.equal(musicVideoRows([other])[0].avatar,normalizeSearchItem(other).channelIcon);
 assert.match(normalizeSearchItem(other).channelIcon,/^data:image\/webp;base64,/);
});


test("channel icon uses provider embedded bytes, nested author metadata and protocol-relative URLs",()=>{
 const raw="UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA";
 const item={id:"abcdefghijk",title:"Song MV",channelIcons:[{url:"//yt3.ggpht.com/icon",base64:raw}]};
 assert.match(musicVideoRows([item])[0].avatar,/^data:image\/webp;base64,/);
 assert.equal(normalizeSearchItem({channelIcons:["//yt3.ggpht.com/icon"]}).channelIcon,"https://yt3.ggpht.com/icon");
 assert.deepEqual(musicAvatarSources({data:{author:{collaborators:[{thumbnail:"https://img.example/author.jpg"}]}}}),["https://img.example/author.jpg"]);
});


test("avatar lookups wait for nearby cards and abort on navigation",async()=>{
 const rows=musicVideoRows(Array.from({length:6},(_,i)=>({id:"abcdefghij"+i,title:"Song MV"})));
 let notify,observed=[],disconnected=0,calls=[];
 class Observer{constructor(cb){notify=cb}observe(node){observed.push(node)}unobserve(){}disconnect(){disconnected++}}
 const controller=new AbortController();
 const nodes=rows.map(row=>({getAttribute:()=>row.id}));
 const scheduler=createMusicAvatarScheduler(rows,null,async id=>{calls.push(id);return {author:{thumbnail:"https://img.example/"+id+".png"}}},controller.signal,Observer);
 scheduler.refresh({querySelectorAll:()=>nodes});assert.equal(observed.length,6);assert.equal(calls.length,0);
 notify([{target:nodes[0],isIntersecting:true},{target:nodes[1],isIntersecting:false}]);
 await new Promise(resolve=>setImmediate(resolve));assert.deepEqual(calls,[rows[0].id]);assert.ok(rows[0].avatar);assert.equal(rows[1].avatar,"");
 controller.abort();notify([{target:nodes[1],isIntersecting:true}]);await new Promise(resolve=>setImmediate(resolve));assert.equal(calls.length,1);assert.equal(disconnected,1);
});
