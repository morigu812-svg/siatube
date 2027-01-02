import test from 'node:test';
import assert from 'node:assert/strict';
import {liveChatLinks,liveNow} from '../src/services/media/liveChat.js';
test('embed uses actual frame hostname and current video',()=>{
 for(const host of ['app.onrender.com','frame.script.googleusercontent.com']){
  const links=liveChatLinks('abcd_123-45',host);
  const url=new URL(links.embed);
  assert.equal(url.origin+url.pathname,'https://www.youtube.com/live_chat');
  assert.equal(url.searchParams.get('embed_domain'),host);
  assert.equal(url.searchParams.get('v'),'abcd_123-45');
  assert.equal(links.watch,'https://www.youtube.com/watch?v=abcd_123-45');
 }
 assert.equal(liveChatLinks('bad&id','host'),null);
});
test('no automatic chat for archives, upcoming or absent metadata',()=>{
 for(const data of [null,{isLiveContent:true},{isUpcoming:true,isLive:true},{isLive:true,liveBroadcastDetails:{endTimestamp:'2026'}}])assert.equal(liveNow(data),false);
 for(const data of [{isLive:true},{streamStatus:'live'},{liveBroadcastDetails:{isLiveNow:true}}])assert.equal(liveNow(data),true);
});
