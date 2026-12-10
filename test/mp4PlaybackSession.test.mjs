import { test } from "node:test";
import assert from "node:assert/strict";
import { createMp4PlaybackSession } from "../src/utils/player/mp4PlaybackSession.js";
const sources=[{url:"https://media.example/one.mp4"},{url:"https://media.example/two.mp4"}];
function fixture() {
  let time=0;const pending=[];
  const session=createMp4PlaybackSession({
    fetchStream:(id,opts)=>new Promise(resolve=>pending.push({resolve,signal:opts.signal})),
    selectCandidates:data=>data,now:()=>time,
  });
  return {session,pending,advance(ms){time+=ms;session.tick();}};
}
test("API deadline exits loading even when the provider never settles, and retry is independent", async () => {
  const {session:s,pending:p,advance}=fixture();
  const first=s.start("abcdefghijk");advance(120001);
  assert.equal(s.getState().phase,"error");assert.equal(p[0].signal.aborted,true);
  const retry=s.start("abcdefghijk");p[0].resolve(sources);await first;
  assert.equal(s.getState().phase,"request");
  p[1].resolve(sources);await retry;assert.equal(s.getState().src,sources[0].url);
});
test("stalled source switches, stale events are ignored, manual play remains available", async () => {
  const {session:s,pending:p,advance}=fixture();
  const start=s.start("abcdefghijk");p[0].resolve(sources);await start;
  const firstKey=s.getState().key;s.event(firstKey,"progress",0.2);
  assert.equal(s.getState().percent,0.2);
  advance(30001);assert.equal(s.getState().src,sources[1].url);
  s.event(firstKey,"error");assert.equal(s.getState().src,sources[1].url);
  const key=s.getState().key;s.event(key,"manual");advance(300000);
  assert.equal(s.getState().phase,"manual");
  s.event(key,"play");s.event(key,"playing",1.5);
  assert.equal(s.getState().phase,"ready");assert.equal(s.getState().percent,1.5);
  s.event(key,"waiting",1.5);advance(30001);assert.equal(s.getState().phase,"error");
});
test("navigation cancels and ignores a late response",async()=>{
  const {session:s,pending:p}=fixture();
  const start=s.start("abcdefghijk");s.cancel();p[0].resolve(sources);await start;
  assert.equal(p[0].signal.aborted,true);assert.equal(s.getState().src,"");
});

test("media clock clears the loading state even if the playing event was missed", async () => {
  const {session:s,pending:p,advance}=fixture();
  const start=s.start("abcdefghijk");p[0].resolve(sources);await start;
  const key=s.getState().key;
  const media={currentTime:0,paused:false,seeking:false,ended:false,readyState:3};
  s.observe(key,media,0.1);
  assert.equal(s.getState().phase,"media");
  media.currentTime=0.2;s.observe(key,media,0.1);
  assert.equal(s.getState().phase,"ready");assert.equal(s.getState().hasPlayed,true);
  s.event(key,"waiting",0.1);
  assert.equal(s.getState().hasPlayed,true);
  media.currentTime=0.5;s.observe(key,media,0.2);
  advance(31000);
  assert.equal(s.getState().phase,"ready");
  assert.equal(s.getState().src,sources[0].url);
});
test("seeking or paused media do not count as active playback, and source changes reset history", async () => {
  const {session:s,pending:p}=fixture();
  const start=s.start("abcdefghijk");p[0].resolve(sources);await start;
  const key=s.getState().key;
  s.observe(key,{currentTime:10,paused:true,seeking:false,ended:false},0.1);
  s.observe(key,{currentTime:20,paused:false,seeking:true,ended:false},0.1);
  assert.equal(s.getState().hasPlayed,false);
  s.event(key,"error");
  assert.equal(s.getState().hasPlayed,false);
  s.observe(key,{currentTime:30,paused:false,seeking:false,ended:false},0.1);
  assert.equal(s.getState().hasPlayed,false);
  s.event(s.getState().key,"playing",0.2);
  assert.equal(s.getState().hasPlayed,true);
  const next=s.start("lmnopqrstuv");p[1].resolve(sources);await next;
  assert.equal(s.getState().hasPlayed,false);
});
