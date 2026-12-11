import test from "node:test";
import assert from "node:assert/strict";
import {parseMusicPreferences,generateMusicPlaylist,createKazuMusicView} from "../src/services/media/musicMode.js";
const mv=(id,title,channel)=>({id,title:title+" Official Music Video",channelName:channel,viewCount:2000000});
const a=mv("aaaaaaaaaaa","First","Artist A");
const b=mv("bbbbbbbbbbb","Second","Artist A");
const c=mv("ccccccccccc","Third","Artist B");
const d=mv("ddddddddddd","Related","Artist C");
test("multiple preferences are split, normalized and deduplicated",()=>{
  assert.deepEqual(parseMusicPreferences("YOASOBI, 米津玄師\n水平線、yoasobi"),["YOASOBI","米津玄師","水平線"]);
  assert.throws(()=>parseMusicPreferences(" , "),/入力/);
  assert.throws(()=>parseMusicPreferences("a,b,c,d,e,f,g,h,i"),/8件/);
});
test("playlist balances seed searches, removes duplicates and adds eligible related videos",async()=>{
  const queries=[];
  const result=await generateMusicPlaylist("Artist A\nArtist B",{
    search:async({query})=>{queries.push(query);return {items:query.startsWith("Artist A")?[a,b]:[a,c]}},
    fetchVideo:async()=>({"Related-videos":{relatedVideos:[d]}})
  });
  assert.equal(queries.length,2);
  assert.deepEqual(result.rows.map(row=>row.id),[a.id,c.id,b.id,d.id]);
});
test("a rate limit stops further requests but preserves partial results",async()=>{
  let calls=0;
  const result=await generateMusicPlaylist("Artist A,Artist B,Artist C",{
    search:async()=>{if(++calls===1)return [a];throw Object.assign(Error("rate limited"),{status:429})},
    fetchVideo:async()=>{assert.fail("must not fetch related videos after a rate limit")}
  });
  assert.equal(calls,2);assert.deepEqual(result.rows.map(row=>row.id),[a.id]);assert.ok(result.warning);
});
test("abort stops generation",async()=>{
  const controller=new AbortController();controller.abort();
  await assert.rejects(generateMusicPlaylist("Artist A",{search:async()=>assert.fail("no request"),signal:controller.signal}),{name:"AbortError"});
});
test("playlist navigation advances only within the selected list",()=>{
  const view=createKazuMusicView(()=>{},()=>{},()=>{},"PLAYER");
  const vm={section:"history",videoId:"",activeIsAi:true,activeTrack:b,activeQueue:[a,b,c]};
  view.methods.moveAiTrack.call(vm,1,b.id);assert.equal(vm.activeTrack.id,c.id);
  view.methods.moveAiTrack.call(vm,-1,c.id);assert.equal(vm.activeTrack.id,b.id);
  view.methods.moveAiTrack.call(vm,1,a.id);assert.equal(vm.activeTrack.id,b.id);
});

test("AI playlist excludes unpopular and unknown counts in search and related results",async()=>{
 const low={...b,viewCount:999999};const unknown={...c,viewCount:undefined};const popular={...d,viewCount:undefined,viewCounts:{short:"120万回視聴"}};
 const result=await generateMusicPlaylist("Artist A",{search:async()=>[low,unknown,a],fetchVideo:async()=>({relatedVideos:[low,unknown,popular]})});
 assert.deepEqual(result.rows.map(row=>row.id),[a.id,d.id]);
 assert.ok(result.rows.every(row=>row.viewCount>=1000000));
});
