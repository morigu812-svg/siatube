import test from 'node:test';
import assert from 'node:assert/strict';
import {kazuCatalogSearch} from '../src/services/api/catalogSearch.js';
import {musicQueryRows,kazuTubeSearchUrl} from '../src/services/media/musicMode.js';
test('YouTube renderer icons survive the GAS catalog transformation for videos and channels',async t=>{
 const icon='https://yt3.ggpht.com/example=s88-c-k-c0x00ffffff-no-rj';
 const channelId='UC'+'a'.repeat(22);
 const data={contents:{items:[{videoRenderer:{videoId:'abcdefghijk',title:{simpleText:'Example video'},ownerText:{runs:[{text:'Example channel',navigationEndpoint:{browseEndpoint:{browseId:channelId}}}]},channelThumbnailSupportedRenderers:{channelThumbnailWithLinkRenderer:{thumbnail:{thumbnails:[{url:icon}]}}}}},{channelRenderer:{channelId,title:{simpleText:'Example channel'},thumbnail:{thumbnails:[{url:icon}]}}}]}};
 t.mock.method(globalThis,'fetch',async()=>({ok:true,json:async()=>({source:'youtube',html:'var ytInitialData = '+JSON.stringify(data)+';'})}));
 const result=await kazuCatalogSearch('example',{signal:new AbortController().signal});
 assert.equal(result.items.length,2);assert.equal(result.items[0].channelIcon,icon);assert.equal(result.items[1].channelIcon,icon);assert.equal(result.items[0].channelId,channelId);
});
test('MV-only video filtering keeps channels and playlists while excluding audio and shorts; zero-result link retains original query',()=>{
 const rows=musicQueryRows({items:[{videoId:'abcdefghijk',title:'Example (Official Music Video)'},{videoId:'12345678901',title:'Example Official Audio'},{videoId:'zzzzzzzzzzz',title:'Example MV',isShort:true},{type:'channel',channelId:'UCexample',title:'MV channel'},{videoId:'yyyyyyyyyyy',title:'Example MV',type:'playlist'}]});
 assert.deepEqual(rows.map(x=>x.id),['abcdefghijk','UCexample','yyyyyyyyyyy']);
 const q='猫 & 空 #1 + 日本語';const url=new URL(kazuTubeSearchUrl(q));assert.equal(url.searchParams.get('q'),q);assert.equal(url.pathname,'/macros/s/AKfycbzWVz8jmxTyLiV61lEGmreV9dEBWoZlE3f8e3asee9knEYNRVemEClfC28rRBNiVEN6BA/exec');
});
test('reuse a small channel image for every video by that channel',async t=>{
 const channelId='UC'+'b'.repeat(22);
 const data={contents:[{videoRenderer:{videoId:'abcdefghijk',title:{simpleText:'Example MV'},ownerText:{runs:[{text:'Band',navigationEndpoint:{browseEndpoint:{browseId:channelId}}}]}}},{channelRenderer:{channelId,title:{simpleText:'Band'},thumbnail:{thumbnails:[{width:88,url:'//yt3.ggpht.com/small'},{width:900,url:'https://yt3.ggpht.com/large'}]}}}]};
 t.mock.method(globalThis,'fetch',async()=>({ok:true,json:async()=>({source:'youtube',html:'var ytInitialData = '+JSON.stringify(data)+';'})}));
 const result=await kazuCatalogSearch('Band',{signal:new AbortController().signal});
 assert.equal(result.items[0].channelIcon,'https://yt3.ggpht.com/small');
 assert.equal(musicQueryRows(result)[0].avatar,'https://yt3.ggpht.com/small');
});
