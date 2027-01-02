import test from 'node:test';
import assert from 'node:assert/strict';
import {readPlaybackProgress,savePlaybackProgress,progressStart,bindPlaybackProgress,removePlaybackProgress,clearPlaybackProgress} from '../src/services/storage/playbackProgress.js';
function storage(){const m=new Map();return {getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i],get length(){return m.size;}};}
function fixture(s,id='abcdefghijk',audio=false){
 const video={currentTime:0,duration:300,readyState:1,seeking:false,matches:()=>true};
 const sound={...video};
 const host=new EventTarget();host.querySelector=kind=>kind==='video'?video:sound;host.querySelectorAll=()=>audio?[video,sound]:[video];
 const win=new EventTarget(),doc=new EventTarget();doc.hidden=false;
 const emit=(type,media=video)=>{const e=new Event(type);Object.defineProperty(e,'target',{value:media});host.dispatchEvent(e);};
 const dispose=bindPlaybackProgress(host,id,{storage:s,win,doc,now:()=>10000});
 return {video,sound,emit,win,doc,dispose};
}
test('saved positions survive new bindings, reload and every video ID independently',()=>{
 const s=storage();let f=fixture(s);f.video.currentTime=123.5;f.emit('timeupdate');f.dispose();
 assert.equal(readPlaybackProgress('abcdefghijk',s).position,123.5);
 f=fixture(s);assert.equal(f.video.currentTime,123.5);f.dispose();
 const other=fixture(s,'12345678901');assert.equal(other.video.currentTime,0);other.video.currentTime=42;other.emit('pause');other.dispose();
 assert.equal(readPlaybackProgress('abcdefghijk',s).position,123.5);
});
test('split video/audio restore together, pagehide flushes and disposed bindings ignore events',()=>{
 const s=storage();savePlaybackProgress('abcdefghijk',75,300,false,s);
 const f=fixture(s,'abcdefghijk',true);assert.equal(f.video.currentTime,75);assert.equal(f.sound.currentTime,75);
 f.video.currentTime=90;f.win.dispatchEvent(new Event('pagehide'));assert.equal(readPlaybackProgress('abcdefghijk',s).position,90);
 f.dispose();f.video.currentTime=200;f.emit('timeupdate');assert.equal(readPlaybackProgress('abcdefghijk',s).position,90);
});
test('unfinished media metadata cannot erase a saved position and finished videos restart at zero',()=>{
 const s=storage();savePlaybackProgress('abcdefghijk',12,300,false,s);
 const f=fixture(s);f.video.currentTime=0;f.emit('pause');assert.equal(readPlaybackProgress('abcdefghijk',s).position,12);
 f.video.currentTime=300;f.emit('ended');f.dispose();assert.equal(progressStart(readPlaybackProgress('abcdefghijk',s)),0);
 assert.equal(progressStart({position:400},300),0);
});
test('storage failures, invalid clocks, per-video deletion and clear keep unrelated settings safe',()=>{
 const s=storage();s.setItem('setting','kept');savePlaybackProgress('abcdefghijk',10,300,false,s);savePlaybackProgress('12345678901',20,300,false,s);
 removePlaybackProgress('abcdefghijk',s);assert.equal(readPlaybackProgress('abcdefghijk',s),null);clearPlaybackProgress(s);assert.equal(s.getItem('setting'),'kept');
 assert.equal(savePlaybackProgress('abcdefghijk',NaN,300,false,s),false);
 assert.equal(savePlaybackProgress('abcdefghijk',10,300,false,{setItem(){throw Error();}}),false);
});
