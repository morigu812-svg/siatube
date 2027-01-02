async function kazuGasLookup(q,signal){
// LINK BASE browser-youtube.js blob 1b6c237de901446c2b255b495ca020478464ec45
// Keep remote scripts out of the admin document. Public lists are read as JSON, never as executable markup.
const site='https://www.youtube.com';
function avatar(value){
 const list=Array.isArray(value)?value:value?.sources||value?.thumbnails||[];
 const size=x=>Number(x?.width)||96;
 return [...list].sort((a,b)=>Math.abs(size(a)-88)-Math.abs(size(b)-88)).map(x=>typeof x?.url==='string'?x.url.replace(/^\/\//,'https://'):'').find(x=>typeof x==='string'&&/^https:\/\/(?:yt3\.ggpht\.com|yt3\.googleusercontent\.com|lh3\.googleusercontent\.com)\//i.test(x))||'';
}
const videoId=id=>typeof id==='string'&&/^[\w-]{11}$/.test(id);
const playlistId=id=>typeof id==='string'&&/^[\w-]{2,128}$/.test(id);
function seconds(value){
  const m=/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/i.exec(value||'');
  const n=m&&(+m[1]||0)*3600+(+m[2]||0)*60+(+m[3]||0);
  return Number.isSafeInteger(n)&&n>0?n:0;
}

function youtubeRoute(url){
  const {hostname:host,pathname:path,searchParams:params}=url;
  if(url.protocol!=='https:'||url.port||url.username||url.password||
    !/^(?:(?:www\.|m\.|music\.)?youtube\.com|(?:www\.)?youtu\.be|(?:www\.)?youtube-nocookie\.com)$/.test(host))return null;
  const short=host.endsWith('youtu.be');
  const id=path==='/embed/videoseries'?null:short?path.slice(1).replace(/\/$/,''):path==='/watch'?params.get('v'):
    path.match(/^\/(?:embed|shorts|live|v)\/([\w-]+)\/?$/)?.[1];
  const list=params.get('list');
  const standalone=['/playlist','/embed/videoseries','/watch'].includes(path)&&!videoId(id);
  if(videoId(id)||(standalone&&playlistId(list))){
    const frame=new URL('/embed/'+(videoId(id)?id:'videoseries'),site);
    frame.searchParams.set('playsinline','1');
    if(playlistId(list))frame.searchParams.set('list',list);
    const start=seconds(params.get('start')||params.get('t')||new URLSearchParams(url.hash.slice(1)).get('t'));
    if(start)frame.searchParams.set('start',String(start));
    const end=seconds(params.get('end'));
    if(end>start)frame.searchParams.set('end',String(end));
    return {frame:frame.href,id:videoId(id)?id:null,...(path.startsWith('/shorts/')&&{short:true})};
  }
  // Never pass account pages, share tokens, or arbitrary URL parameters to GAS.
  if(!/^(?:www\.|m\.)?youtube\.com$/.test(host))return {};
  if(path==='/shorts'||path==='/shorts/')return {catalog:site+'/shorts/',feed:true};
  if(path==='/')return {catalog:site+'/'};
  if(path==='/results'&&params.get('search_query')?.trim()){
    const search=new URL('/results',site);
    search.searchParams.set('search_query',params.get('search_query'));
    if(params.get('sp'))search.searchParams.set('sp',params.get('sp'));
    return {catalog:search.href};
  }
  if(/^\/(?:@[^/]+|(?:channel|user|c)\/[\w-]+)(?:\/(?:videos|shorts|streams|playlists|featured))?\/?$/.test(path)){
    return {catalog:site+path};
  }
  return {};
}

function initialData(html){
  const re=/(?:\bytInitialData|window\[["']ytInitialData["']\])\s*=\s*(?=\{)/g;
  for(const match of html.matchAll(re)){
    const start=match.index+match[0].length;
    let depth=0,quoted=false;
    for(let i=start;i<html.length;i++){
      const ch=html[i];
      if(quoted&&ch==='\\'){i++;continue;}
      if(ch==='"')quoted=!quoted;
      if(quoted)continue;
      if(ch==='{')depth++;
      if(ch==='}'&&!--depth){
        try{return JSON.parse(html.slice(start,i+1));}catch{return null;}
      }
    }
    return null;
  }
}
function label(value){
  const str=value?.simpleText||value?.content||(Array.isArray(value?.runs)&&value.runs.map(x=>x?.text).join(''));
  return typeof str==='string'?str.slice(0,350):'';
}
function channelVideos(endpoint){
  const browse=endpoint?.browseEndpoint;
  const id=browse?.browseId;
  if(/^UC[\w-]{22}$/.test(id))return site+'/channel/'+id+'/videos';
  const path=browse?.canonicalBaseUrl||endpoint?.commandMetadata?.webCommandMetadata?.url;
  if(typeof path==='string'&&/^\/@[^/?#\\]+\/?$/.test(path))return site+path.replace(/\/$/,'')+'/videos';
}
function youtubeItems(html){
  const data=initialData(html),items=new Map();
  const owner=data?.metadata?.channelMetadataRenderer||data?.response?.metadata?.channelMetadataRenderer;
  const ownerUrl=channelVideos({browseEndpoint:{browseId:owner?.externalId}});
  // The Shorts landing page supplies a single reel outside the usual grid.
  const reel=data?.replacementEndpoint?.reelWatchEndpoint?.videoId||data?.reelWatchEndpoint?.videoId||data?.currentVideoEndpoint?.reelWatchEndpoint?.videoId;
  if(videoId(reel)){
    let title='',author='',channelUrl;
    function readOverlay(node,depth){
      if(!node||typeof node!=='object'||depth>35)return;
      const name=node.reelChannelBarViewModel?.channelName;
      title||=label(node.videoTitleHeaderViewModel?.videoTitle);
      author||=label(name);
      channelUrl||=channelVideos(name?.commandRuns?.[0]?.onTap?.innertubeCommand)||channelVideos(node.videoDescriptionHeaderRenderer?.channelNavigationEndpoint);
      for(const child of Object.values(node))readOverlay(child,depth+1);
    }
    readOverlay(data.overlay,0);readOverlay(data.engagementPanels,0);
    const href=site+'/shorts/'+reel;
    items.set(href,{id:reel,href,title:title||'ショート',author,channelUrl,short:true});
  }
  function collect(node,depth){
    if(!node||typeof node!=='object'||depth>60||items.size>=100)return;
    if(node.adSlotRenderer||node.promotedVideoRenderer)return;
    const video=node.videoRenderer||node.gridVideoRenderer||node.compactVideoRenderer||node.videoWithContextRenderer||node.playlistVideoRenderer||node.playlistPanelVideoRenderer||node.reelItemRenderer;
    const model=node.shortsLockupViewModel||node.lockupViewModel;
    const meta=model?.metadata?.lockupMetadataViewModel;
    const id=video?.videoId||video?.navigationEndpoint?.watchEndpoint?.videoId||video?.navigationEndpoint?.reelWatchEndpoint?.videoId||
      model?.rendererContext?.commandContext?.onTap?.innertubeCommand?.reelWatchEndpoint?.videoId||
      model?.onTap?.innertubeCommand?.reelWatchEndpoint?.videoId||model?.onTap?.innertubeCommand?.watchEndpoint?.videoId||
      model?.rendererContext?.commandContext?.onTap?.innertubeCommand?.watchEndpoint?.videoId||model?.contentId;
    const title=label(video?.title)||label(video?.headline)||label(meta?.title)||label(model?.overlayMetadata?.primaryText)||
      (node.shortsLockupViewModel&&String(model.accessibilityText||'ショート').replace(/, [^,]*回視聴.*$/,'').slice(0,350));
    if(videoId(id)&&title){
      const parts=meta?.metadata?.contentMetadataViewModel?.metadataRows||[];
      const bylines=[video?.ownerText,video?.shortBylineText,video?.longBylineText];
      const texts=parts.flatMap(row=>row.metadataParts?.map(part=>part.text)||[]);
      const endpoint=[...bylines,...texts].flatMap(text=>[
        ...(text?.runs||[]).map(run=>run.navigationEndpoint),
        ...(text?.commandRuns||[]).map(run=>run.onTap?.innertubeCommand)
      ]).find(channelVideos);
      const channelUrl=channelVideos(endpoint)||channelVideos(video?.channelThumbnailSupportedRenderers?.channelThumbnailWithLinkRenderer?.navigationEndpoint)||ownerUrl;
      const channelIcon=avatar(video?.channelThumbnailSupportedRenderers?.channelThumbnailWithLinkRenderer?.thumbnail)||avatar(meta?.image?.decoratedAvatarViewModel?.avatar?.avatarViewModel?.image)||avatar(meta?.image?.avatarViewModel?.image)||avatar(video?.channelThumbnail)||avatar(owner?.avatar);
      const author=bylines.map(label).find(Boolean)||(ownerUrl&&owner?.title)||label(texts[0])||'';
      const short=!!(node.shortsLockupViewModel||node.reelItemRenderer||video?.navigationEndpoint?.reelWatchEndpoint||
        model?.rendererContext?.commandContext?.onTap?.innertubeCommand?.reelWatchEndpoint);
      const href=site+(short?'/shorts/':'/watch?v=')+id;
      const duration=label(video?.lengthText);
      const metaText=[label(video?.shortViewCountText)||label(video?.viewCountText),label(video?.publishedTimeText)].filter(Boolean).join(' • ')||texts.map(label).filter(t=>t&&t!==author).join(' • ');
      const shortCount=short&&label(model?.overlayMetadata?.secondaryText);
      if(!items.has(href))items.set(href,{href,id,title,author,channelIcon,...(shortCount&&{shortCount}),...(short&&{short}),...(channelUrl&&{channelUrl}),...(duration&&{duration}),...(metaText&&{meta:metaText})});
      return;
    }
    const channel=node.channelRenderer,playlist=node.playlistRenderer||node.gridPlaylistRenderer;
    const list=playlist?.playlistId||model?.contentId;
    if(channel&&/^UC[\w-]{22}$/.test(channel.channelId)&&label(channel.title)){
      const href=site+'/channel/'+channel.channelId+'/videos';
      items.set(href,{href,title:label(channel.title),author:'チャンネル',channelCard:true,channelIcon:avatar(channel.thumbnail)});
    }else if((playlist||model?.contentType==='LOCKUP_CONTENT_TYPE_PLAYLIST')&&playlistId(list)&&(title||label(playlist?.title))){
      const href=site+'/playlist?list='+list;
      items.set(href,{href,title:title||label(playlist.title),author:'再生リスト'});
    }else for(const value of Object.values(node))collect(value,depth+1);
  }
  collect(data?.contents||data?.response?.contents,0);
  if(!Array.from(items.values()).some(x=>x.id)){
    collect(data?.onResponseReceivedCommands,0);
    collect(data?.onResponseReceivedActions,0);
    collect(data?.onResponseReceivedEndpoints,0);
  }
  // Older HTML and server-rendered lists may have links instead of renderers.
  if(!Array.from(items.values()).some(x=>x.id)&&/(?:\/watch\?|\/shorts\/|\/live\/)/.test(html)){
    const template=document.createElement('template');
    template.innerHTML=html;
    for(const a of template.content.querySelectorAll('a[href*="/watch?"],a[href*="/shorts/"],a[href*="/live/"]')){
      if(items.size>=100)break;
      let url;
      try{url=new URL(a.getAttribute('href'),site);}catch{continue;}
      const id=youtubeRoute(url)?.id;
      const title=(a.getAttribute('title')||a.getAttribute('aria-label')||a.textContent).trim().slice(0,350);
      if(!id||!title||a.closest('[hidden],[aria-hidden=true]'))continue;
      const short=url.pathname.startsWith('/shorts/');
      const href=site+(short?'/shorts/':'/watch?v=')+id;
      if(!items.has(href))items.set(href,{href,id,title,author:'YouTube',...(short&&{short})});
    }
  }
  return Array.from(items.values());
}

function youtubeWebItems(results){
  const items=new Map();
  for(const {href,title} of results){
    let id;
    try{id=youtubeRoute(new URL(href))?.id;}catch{continue;}
    if(!id||items.has(id)||!title?.trim())continue;
    items.set(id,{href:site+'/watch?v='+id,id,title:title.replace(/ - YouTube$/i,''),author:'YouTube'});
  }
  return Array.from(items.values());
}


 const read=async kind=>{
  const url=new URL('https://script.google.com/macros/s/AKfycbzWVz8jmxTyLiV61lEGmreV9dEBWoZlE3f8e3asee9knEYNRVemEClfC28rRBNiVEN6BA/exec');
  url.searchParams.set('kazuSearch',kind);
  url.searchParams.set('q',q);
  const res=await fetch(url,{signal,credentials:'omit'});
  if(!res.ok)throw Error('GAS '+res.status);
  const data=await res.json();
  if(typeof data.html!=='string'||data.source!==kind)throw Error('検索ページを取得できませんでした');
  return data.html;
 };
 let items=[],source='youtube';
 try{items=youtubeItems(await read(source))}catch(err){if(signal.aborted)throw err}
 if(!items.some(row=>row.id||row.channelCard)){
  try{
   const document=window.document.createElement('template');
   document.innerHTML=await read('yahoo');
   const linksRoot=document.content;
   const links=[...linksRoot.querySelectorAll('.Algo a.sw-Card__space[href],#web ol>li>a[href],.sw-Card__title a[href],.sw-Card__titleInner[href],#contents h3 a[href],#contents a[href]:has(h3)')].filter(a=>!a.closest('[hidden],[aria-hidden=true],[data-ad],.Ad,.Sponsored,[data-sponsored]'));
   const web=youtubeWebItems(links.map(a=>({href:a.getAttribute('href'),title:(a.querySelector('h3')||a).textContent.trim().slice(0,350)})));
   if(web.length){source='yahoo';items=web}

  }catch(err){if(!items.length||signal.aborted)throw err}
 }
 return {items,source};
}
export async function kazuCatalogSearch(q,options){
 const controller=new AbortController();
 const cancel=()=>controller.abort();
 const signal=options.signal;
 if(signal?.aborted)throw signal.reason;
 signal?.addEventListener('abort',cancel,{once:true});
 const timer=setTimeout(cancel,25000);
 try{
  const data=await kazuGasLookup(q,controller.signal);
  {
   const items=data.items.map(row=>{
    const channelId=row.channelUrl?.match(/\/channel\/(UC[\w-]{22})/)?.[1]||'';
    if(row.channelCard)return {type:'channel',channelName:row.title,channelIcon:row.channelIcon||'',channelId:new URL(row.href).pathname.split('/')[2]};
    if(!row.id){
     const playlistId=new URL(row.href).searchParams.get('list');
     return {type:'playlist',playlistId,videoId:playlistId,title:row.title};
    }
    const [views,publishedTime]=String(row.meta||'').split(' • ');
    const count=views.replaceAll(',','').match(/^([\d.]+)\s*([万億KM]?)/i);
    const raw=count?Math.round(Number(count[1])*({'万':1e4,'億':1e8,K:1e3,M:1e6}[count[2].toUpperCase()]||1)):0;
    return {type:'video',videoId:row.id,title:row.title,channelId,channelName:row.author,
     channelIcon:row.channelIcon||'',duration:row.duration,isShort:!!row.short,viewCounts:{short:views,raw},publishedTime,
     thumbnail:'https://i.ytimg.com/vi/'+row.id+'/hqdefault.jpg'};
   });
   // A channel card or another result often already supplies the same icon.
   const icons=new Map(items.filter(x=>x.channelId&&x.channelIcon).map(x=>[x.channelId,x.channelIcon]));
   for(const item of items)if(!item.channelIcon&&icons.has(item.channelId))item.channelIcon=icons.get(item.channelId);
   if(items.length)return {items,continuationToken:null,source:data.source};
  }
  return {items:[],continuationToken:null,source:data.source};
 }finally{
  clearTimeout(timer);
  signal?.removeEventListener('abort',cancel);
 }
}