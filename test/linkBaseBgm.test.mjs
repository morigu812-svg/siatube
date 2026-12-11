import test from "node:test";
import assert from "node:assert/strict";
import {linkBaseBgmTracks,linkBaseBgmNext,createLinkBaseBgmView,loadLinkBaseBgmNames} from "../src/services/media/musicMode.js";
test("BGM catalog lists real distinct public MP3 paths",()=>{
 const rows=linkBaseBgmTracks();assert.equal(rows.length,20);assert.equal(new Set(rows.map(row=>row.url)).size,20);
 assert.ok(rows.every(row=>row.url.startsWith("https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/")&&row.url.endsWith(".mp3")&&!row.url.includes(" ")));
 assert.equal(linkBaseBgmNext(0,20),1);assert.equal(linkBaseBgmNext(19,20),-1);
});
test("BGM uses one audio element and advances in order",()=>{
 const view=createLinkBaseBgmView(()=>{});let plays=0;const audio={src:"",getAttribute(){return this.src},load(){},play(){plays++;return Promise.resolve()},paused:true,pause(){}};
 const vm={...view.data(),$refs:{audio}};for(const [key,fn] of Object.entries(view.methods))vm[key]=fn.bind(vm);
 vm.playTrack(0);assert.equal(audio.src,vm.tracks[0].url);assert.equal(plays,1);
 vm.ended();assert.equal(vm.index,1);assert.equal(plays,2);
 vm.repeat=true;vm.ended();assert.equal(vm.index,1);assert.equal(audio.currentTime,0);
});

test("canonical BGM names are read-only and keyed by exact file",async()=>{
 const track=linkBaseBgmTracks()[0];
 const rows=linkBaseBgmTracks([{file:track.filename,name:"  管理者の曲名  "},{file:"missing.mp3",name:"invalid"}]);
 assert.equal(rows[0].displayName,"管理者の曲名");assert.equal(rows[0].url,track.url);
 assert.equal(rows[1].displayName,"BGM 2");
 const component=createLinkBaseBgmView(()=>{});
 assert.equal(component.methods.saveRename,undefined);
 const data=await loadLinkBaseBgmNames(async(url,options)=>{assert.ok(url.includes("?refresh="));assert.equal(options.cache,"no-store");return {ok:true,json:async()=>[]}});
 assert.deepEqual(data,[]);
});
