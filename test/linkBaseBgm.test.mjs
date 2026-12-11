import test from "node:test";
import assert from "node:assert/strict";
import {linkBaseBgmTracks,linkBaseBgmNext,createLinkBaseBgmView} from "../src/services/media/musicMode.js";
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
