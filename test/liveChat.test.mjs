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
import {readLiveChat} from '../src/services/media/liveChat.js';
import {readFileSync} from 'node:fs';
test('iPad has in-page chat with no external navigation',()=>{
 const s=readFileSync('src/components/player/LiveChat.vue','utf8');
 assert.doesNotMatch(s,/<a |window.open|mobile|navigator.userAgent/);
 assert.match(s,/iframe v-if="links.embed"/);
});
test('public chat follows interval, deduplicates, removes deleted text and keeps credentials out of URLs',async()=>{
 const pages=[{items:[{liveStreamingDetails:{activeLiveChatId:'chat'}}]},
 {items:[{id:'x',snippet:{displayMessage:'one'}}],nextPageToken:'next',pollingIntervalMillis:9000},
 {items:[{snippet:{messageDeletedDetails:{deletedMessageId:'x'}}},{id:'b',snippet:{displayMessage:'two'}},{id:'b',snippet:{displayMessage:'two'}}]}];
 const snapshots=[];
 await readLiveChat('abcdefghijk','private-key',new AbortController().signal,rows=>snapshots.push(rows.map(r=>r.text)),async(url,opts)=>{
 assert.ok(!url.includes('private-key'));
 assert.equal(opts.headers['X-Goog-Api-Key'],'private-key');
 if(pages.length===1)assert.match(url,/pageToken=next/);
 return Response.json(pages.shift());
 },async ms=>assert.equal(ms,9000));
 assert.deepEqual(snapshots,[['one'],['two']]);
});
test('closing chat stops further requests',async()=>{
 const ctrl=new AbortController();let n=0;
 await readLiveChat('abcdefghijk','key',ctrl.signal,()=>ctrl.abort(),async()=>Response.json(++n===1?{items:[{liveStreamingDetails:{activeLiveChatId:'chat'}}]}:{items:[],nextPageToken:'n'}));
 assert.equal(n,2);
});
