import { kazuUserErrorMessage } from "../diagnostics/userErrorMessage.js";
import { normalizeKazuEmbeddedRaster } from "./thumbnailDisplay.js";
import { kazuThumbnailWidth } from "./thumbnailQuality.js";
import { kazuChannelIcon } from "../api/siatubeAdapters.js";
import { kazuReportError, kazuClearMusicCachesOnError } from "../diagnostics/errorReporter.js";
import { loadAutoplay } from "../storage/settingsManager.js";

// Work with provider-supplied image bytes; never resize or recompress.
function musicImageSource(value){
  if(typeof value!=="string")return "";
  const src=value.trim(),embedded=normalizeKazuEmbeddedRaster(src);
  if(embedded)return embedded;
  if(/^\/\/[a-z0-9.-]+\//i.test(src))return "https:"+src;
  return /^https:\/\/[^\s]+$/i.test(src)?src:"";
}
function collectMusicImages(value,entries=[],width=0,depth=0){
  if(!value||depth>5||entries.length>=80)return entries;
  if(typeof value==="string"){
    const url=musicImageSource(value);if(url)entries.push({url,width});return entries;
  }
  if(Array.isArray(value)){for(const item of value)collectMusicImages(item,entries,width,depth+1);return entries}
  if(typeof value!=="object")return entries;
  const w=Number(value.width)||width;
  for(const key of ["url","src","base64","data","base64imge"])collectMusicImages(value[key],entries,w,depth+1);
  for(const [key,item] of Object.entries(value)){
    if(["url","src","base64","data","base64imge","width","height"].includes(key))continue;
    if(typeof item==="object"||/^(?:maxres|standard|medium|high|default|large|small|original|thumbnail|avatar|icon)$/i.test(key))
      collectMusicImages(item,entries,w,depth+1);
  }
  return entries;
}
function musicImageWidth(entry){
  const actual=kazuThumbnailWidth(entry);
  if(/^data:image\//i.test(entry.url))return actual;
  const name=entry.url.match(/\/(maxresdefault|sddefault|hq720|hqdefault|mqdefault|default)\.(?:webp|jpg|jpeg)(?:[?#]|$)/i)?.[1]?.toLowerCase();
  return Math.max(actual,({maxresdefault:1280,sddefault:640,hq720:720,hqdefault:480,mqdefault:320,default:120})[name]||0);
}
function rankMusicImages(entries,preferWebp=false){
  const best=new Map();
  for(const entry of entries){
    if(!entry?.url)continue;
    const width=musicImageWidth(entry),previous=best.get(entry.url);
    if(!previous||width>previous.width)best.set(entry.url,{url:entry.url,width});
  }
  const webp=url=>/^data:image\/webp;base64,|\.webp(?:[?#]|$)/i.test(url);
  return [...best.values()].sort((a,b)=>b.width-a.width||(preferWebp?Number(webp(b.url))-Number(webp(a.url)):0)||Number(/^data:image\//i.test(b.url))-Number(/^data:image\//i.test(a.url))).map(item=>item.url);
}
export function musicThumbnailSources(row,id){
  const entries=collectMusicImages([row.thumbnails,row.thumbnail,row.thumbnailUrl,row.base64imge,row.thumbnailBase64]);
  // Request only ordinary, publicly available YouTube thumbnail files.
  // If a resolution is not supplied, retain the provider's original image.
  if(/^[A-Za-z0-9_-]{11}$/.test(id||"")){
    for(const [name,width] of [["maxresdefault",1280],["sddefault",640],["hqdefault",480]])
      entries.push({url:"https://i.ytimg.com/vi_webp/"+id+"/"+name+".webp",width});
  }
  return rankMusicImages(entries,true);
}
export function musicAvatarSources(row,depth=0){
  if(!row||typeof row!=="object"||depth>2)return [];
  const author=row.author&&typeof row.author==="object"?row.author:{};
  const channel=row.channel&&typeof row.channel==="object"?row.channel:{};
  const primary=kazuChannelIcon(row);
  const alternatives=rankMusicImages(collectMusicImages([
    row.channelIcon,row.channelIcons,row.channelThumbnail,row.channelThumbnails,row.channelAvatar,row.channelAvatarUrl,
    row.authorIcon,row.authorThumbnail,row.authorThumbnails,row.avatar,row.avatars,row.avatarUrl,row.icon,row.icons,row.iconUrl,
    author.collaborators?.[0]?.thumbnail,author.avatar,author.avatars,author.avatarUrl,author.thumbnail,author.thumbnails,author.icon,author.icons,author.channelIcons,
    channel.avatar,channel.avatars,channel.avatarUrl,channel.thumbnail,channel.thumbnails,channel.icon,channel.icons,channel.channelIcons
  ]),true);
  const nested=[row.data,row.video,row.result].flatMap(item=>item&&typeof item==="object"&&!Array.isArray(item)?musicAvatarSources(item,depth+1):[]);
  const all=[primary,...alternatives,...nested].filter(Boolean);
  // Use existing embedded image bytes first when available; never fetch through an alternate route.
  return [...new Set([...all.filter(src=>src.startsWith("data:image/")),...all])];
}
export function musicChannelIdentity(row){
  const candidates=[row.channelId,row.authorId,row.author?.channelId,row.author?.id,row.channel?.channelId,row.channel?.id,row.handle,row.author?.handle,row.channel?.handle];
  return candidates.find(id=>typeof id==="string"&&(/^UC[A-Za-z0-9_-]{22}$/.test(id)||/^@[A-Za-z0-9_.-]{1,80}$/.test(id)))||"";
}
export function advanceMusicImage(row,key,current){
  if(!row||row[key]!==current)return false;
  const sources=row[key+"Sources"]||[],next=sources[sources.indexOf(current)+1]||"";
  row[key]=next===current?"":next;
  return !!row[key];
}
const musicAvatarCache=new Map();
export function clearKazuMusicAvatarCache(){musicAvatarCache.clear();}
const avatarRequests=new WeakMap();
function musicAvatarUnavailable(error){
  return [401,403,429].includes(Number(error?.status))||/RATE_LIMIT|CHALLENGE_REQUIRED|DENIED|FORBIDDEN/i.test(String(error?.code||""));
}
function cachedAvatarSources(key,sources){
  if(!sources.length)return;
  if(musicAvatarCache.size>=300)musicAvatarCache.delete(musicAvatarCache.keys().next().value);
  musicAvatarCache.set(key,sources);
}
function availableMusicAvatars(row,sources){
  return [...new Set(sources)].filter(url=>!row.avatarFailedSources?.includes(url));
}
function applyMusicAvatars(row,sources,signal){
  if(signal?.aborted||row.avatar)return false;
  const candidates=availableMusicAvatars(row,sources);
  if(!candidates.length)return false;
  row.avatarSources=candidates;row.avatar=candidates[0];return true;
}
// Resolve provider metadata through the existing authorized API, preserving its
// request limits and cancellation. Cache by channel and share in-flight requests.
export async function hydrateMusicAvatars(rows,fetchChannel,fetchVideo,signal){
  if(!signal||signal.aborted)return;
  let state=avatarRequests.get(signal);
  if(!state){state={pending:new Map(),stopped:false};avatarRequests.set(signal,state)}
  const groups=new Map();
  for(const row of rows){
    if(row.avatar||row.avatarLookupDone)continue;
    const key=row.channelId?"channel:"+row.channelId:"video:"+row.id;
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(row);
  }
  const options={signal,retries:0,timeout:15000};
  async function resolve(key,request){
    if(signal.aborted||state.stopped)return [];
    if(musicAvatarCache.has(key))return musicAvatarCache.get(key);
    if(state.pending.has(key))return state.pending.get(key);
    const pending=(async()=>{
      try{
        const payload=await request();
        if(signal.aborted)return [];
        const sources=musicAvatarSources(payload);
        cachedAvatarSources(key,sources);
        return sources;
      }catch(error){if(musicAvatarUnavailable(error))state.stopped=true;return []}
    })();
    state.pending.set(key,pending);
    try{return await pending}finally{state.pending.delete(key)}
  }
  const work=[...groups.entries()];let cursor=0;
  async function worker(){
    while(!signal.aborted&&!state.stopped&&cursor<work.length){
      const [key,group]=work[cursor++];
      const first=group[0];
      if(first.channelId&&typeof fetchChannel==="function"){
        const sources=await resolve(key,()=>fetchChannel(first.channelId,options));
        for(const row of group)applyMusicAvatars(row,sources,signal);
      }
      for(const row of group){
        if(signal.aborted||state.stopped)return;
        if(row.avatar||row.avatarLookupDone)continue;
        // A channel response can repeat the failed URL. Only use a different
        // source if the provider's video metadata actually contains one.
        if(typeof fetchVideo==="function"){
          const sources=await resolve("video:"+row.id,()=>fetchVideo(row.id,options));
          if(signal.aborted||state.stopped)return;
          applyMusicAvatars(row,sources,signal);
        }
        row.avatarLookupDone=true;
      }
    }
  }
  await Promise.all([worker(),worker()]);
}
// Only look up missing avatars near the viewport. One serialized batch
// per feed keeps the existing two-worker limit even during rapid scrolling.
const musicAvatarSchedulers=new WeakMap();
export function createMusicAvatarScheduler(rows,fetchChannel,fetchVideo,signal,Observer=globalThis.IntersectionObserver){
  const byId=new Map(rows.map(row=>[row.id,row])),pending=new Set(),active=new Set();
  let observer=null,running=false,scheduled=false,disposed=false;
  async function drain(){
    scheduled=false;if(running||disposed||signal.aborted)return;
    running=true;
    try{
      while(pending.size&&!disposed&&!signal.aborted){
        const batch=[...pending].filter(row=>!row.avatar&&!row.avatarLookupDone);pending.clear();
        if(!batch.length)break;
        batch.forEach(row=>active.add(row));
        try{await hydrateMusicAvatars(batch,fetchChannel,fetchVideo,signal)}
        finally{active.clear()}
      }
    }finally{running=false}
  }
  function enqueue(row){
    if(disposed||signal.aborted||!row||row.avatar||row.avatarLookupDone||active.has(row))return;
    pending.add(row);
    if(!running&&!scheduled){scheduled=true;void Promise.resolve().then(drain).catch(()=>{})}
  }
  function refresh(root){
    if(disposed||signal.aborted)return;
    observer?.disconnect();observer=null;
    if(typeof Observer!=="function"||!root?.querySelectorAll){rows.forEach(enqueue);return;}
    try{
      observer=new Observer(entries=>{
        for(const entry of entries){
          if(!entry.isIntersecting)continue;
          observer?.unobserve(entry.target);
          enqueue(byId.get(entry.target.getAttribute("data-kazu-avatar-id")));
        }
      },{rootMargin:"280px 0px"});
      for(const node of root.querySelectorAll("[data-kazu-avatar-id]")){
        const row=byId.get(node.getAttribute("data-kazu-avatar-id"));
        if(row&&!row.avatar&&!row.avatarLookupDone)observer.observe(node);
      }
    }catch{observer?.disconnect();observer=null;rows.forEach(enqueue)}
  }
  function dispose(){disposed=true;observer?.disconnect();observer=null;pending.clear();}
  signal.addEventListener?.("abort",dispose,{once:true});
  return {refresh,enqueue,dispose};
}
export function failMusicAvatar(row,current){
  if(!row||!current||row.avatar!==current)return false;
  row.avatarFailedSources=[...new Set([...(row.avatarFailedSources||[]),current])];
  const next=availableMusicAvatars(row,row.avatarSources||[]);
  row.avatarSources=next;row.avatar=next[0]||"";
  return !row.avatar;
}
// Use explicit music-video metadata or a recognizable MV label.
// Do not treat every music-category video, audio track or Shorts result as a music video.
function musicViewNumber(value,depth=0){
  if(depth>5||value==null)return 0;
  if(typeof value==="number")return Number.isFinite(value)&&value>=0?Math.floor(value):0;
  if(Array.isArray(value))return musicViewNumber(value.map(part=>typeof part==="string"?part:part?.text||"").join(""),depth+1);
  if(typeof value==="object"){for(const k of ["raw","count","full","short","value","text","simpleText","runs","label"]){const n=musicViewNumber(value[k],depth+1);if(n>0)return n;}return 0;}
  let s=String(value).normalize("NFKC").trim().replace(/[,，\s]/g,"").replace(/^(?:視聴回数|再生回数|views?|viewcount)[:：]?/i,"").replace(/(?:回視聴|回再生|回|views?|視聴回数|再生回数|視聴|再生)$/i,"");
  const m=s.match(/^(\d+(?:\.\d+)?)(億|万|千|[kmb])?$/i),scale={"億":1e8,"万":1e4,"千":1e3,k:1e3,m:1e6,b:1e9};
  if(m)return Math.floor(Number(m[1])*(scale[(m[2]||"").toLowerCase()]||1));
  const x=s.match(/^(?:(\d+)億)?(?:(\d+)万)?(?:(\d+)千)?(\d+)?$/);return x&&/[億万千]/.test(s)?Number(x[1]||0)*1e8+Number(x[2]||0)*1e4+Number(x[3]||0)*1e3+Number(x[4]||0):0;
}
function musicViewCount(row){for(const v of [row.viewCount,row.statistics?.viewCount,row.viewCounts,row.views,row.viewCountText,row.view_count,row.viewsCount,row.view_count_text,row.stats]){const n=musicViewNumber(v);if(n>0)return n;}return 0;}
export function musicVideoRows(data,allowUnlabelled=false){
  const rows=Array.isArray(data)?data:Array.isArray(data?.items)?data.items:[];
  const seen=new Set(),result=[];
  function text(value){
    if(typeof value==="string")return value;
    if(Array.isArray(value))return value.map(text).join(" ");
    return value?.simpleText||value?.text||text(value?.runs||[]);
  }
  for(const row of rows){
    if(!row||typeof row!=="object")continue;
    const id=String(row.videoId||row.id||""),title=text(row.title).normalize("NFKC");
    const type=String(row.type||"").toLowerCase(),kind=String(row.musicVideoType||row.videoType||row.contentType||"").toUpperCase();
    if(!/^[A-Za-z0-9_-]{11}$/.test(id)||seen.has(id)||row.isLive||row.isUpcoming||row.isShort||row.isShorts||
      ["live","upcoming","short","shorts","channel","playlist","post","reel"].includes(type)||
      /SHORT|REEL/.test(kind)||/\/shorts\//i.test(row.url||row.videoUrl||""))continue;
    if(/(?:lyric(?:s)?\s*video|official\s*audio|audio\s*only|歌詞動画|リリックビデオ|カラオケ|karaoke|reaction|リアクション|\bteaser\b|予告|#shorts|メイキング|behind the scenes|making of)/i.test(title))continue;
    if(["MUSIC_VIDEO_TYPE_ATV","MUSIC_VIDEO_TYPE_UGC","MUSIC_VIDEO_TYPE_PODCAST_EPISODE"].includes(kind))continue;
    const explicit=row.isMusicVideo===true||["MUSIC_VIDEO_TYPE_OMV","MUSIC_VIDEO","OFFICIAL_MUSIC_VIDEO"].includes(kind);
    const label=/(?:music\s*video|ミュージック[・\s]?ビデオ|ミュージックビデオ|(?:^|[^A-Za-z0-9])M\.?V\.?(?:$|[^A-Za-z0-9]))/i.test(title);
    if(!explicit&&!label&&!(allowUnlabelled&&title.trim()&&(!kind||["VIDEO","NORMAL","REGULAR","VIDEO_TYPE_NORMAL"].includes(kind))))continue;
    seen.add(id);
    const thumbnailSources=musicThumbnailSources(row,id),avatarSources=musicAvatarSources(row);
    const duration=typeof row.duration==="string"&&/^\d{1,3}(?::\d{2}){1,2}$/.test(row.duration)?row.duration:"";
    const stats=text(row.viewCounts?.short||row.viewCounts?.full||row.viewCountText||"");
    result.push({id,title:title||"Music Video",channel:text(row.channelName||row.channel?.name||row.channel||row.author?.name||row.author),channelId:musicChannelIdentity(row),duration,stats,viewCount:musicViewCount(row),thumbnail:thumbnailSources[0]||"",thumbnailSources,avatar:avatarSources[0]||"",avatarSources});
  }
  return result;
}

const KAZU_MUSIC_LAYOUT_CSS="\n.kazu-music-header.header-wrapper{display:flex!important;align-items:center!important;justify-content:initial!important;gap:8px!important;height:56px!important;padding:0 16px!important;background:var(--bg-primary,#fff)!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important}\n.kazu-music-header .toggle-sidebar-button{display:flex!important;order:0;flex:0 0 40px;margin:0!important;border-radius:50%!important}\n.kazu-music-header .header-brand{order:1;flex:0 0 auto;min-width:0;padding:0 6px!important;background:transparent!important}\n.kazu-music-header .brand-name{font-size:18px!important;letter-spacing:-.7px!important}\n.kazu-music-header .brand-name small{display:none!important}\n.kazu-music-header .header-search{order:2;flex:1 1 640px!important;max-width:640px!important;min-width:0!important;position:relative!important;margin:0 auto!important;height:40px!important}\n.kazu-music-header .search-input{border-radius:40px 0 0 40px!important;background:var(--bg-primary,#fff)!important;font-size:16px!important;padding-left:16px!important}\n.kazu-music-header .search-button{border-radius:0 40px 40px 0!important;flex:0 0 64px!important}\n.kazu-music-header .clear-button{right:64px!important}\n.kazu-music-header .kazu-music-header-action{order:3;flex:0 0 auto;min-width:40px;white-space:nowrap;margin-left:8px!important}\n#app:has(.kazu-music-shell){padding-top:56px!important;padding-bottom:0!important}\n.app-content.kazu-music-shell{margin:0!important;padding:0!important;width:100%!important;max-width:none!important;min-height:calc(100dvh - 56px);transition:none!important}\n.kazu-music-view{--music-side:72px;--music-bg:var(--bg-primary,#fff);--music-muted:var(--text-secondary,#606060);--music-chip:var(--bg-secondary,#f2f2f2);color:var(--text-primary,#0f0f0f);background:var(--music-bg);font-family:Arial,\"Hiragino Kaku Gothic ProN\",Meiryo,sans-serif;line-height:1.4;min-height:calc(100dvh - 56px);box-sizing:border-box}\n.kazu-music-expanded .kazu-music-view{--music-side:240px}\n.kazu-music-view *, .kazu-music-view *:before,.kazu-music-view *:after{box-sizing:border-box}\n.kazu-music-nav{position:fixed;top:56px;bottom:0;left:0;z-index:990;width:var(--music-side);padding:8px 4px;overflow-y:auto;background:var(--music-bg);scrollbar-width:thin;transition:none}\n.kazu-music-expanded .kazu-music-nav{padding:8px 12px}\n.kazu-music-nav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;width:100%;height:64px;border:0;border-radius:10px;background:transparent;color:inherit;font:400 10px/1.2 inherit;font-size:10px;cursor:pointer}\n.kazu-music-expanded .kazu-music-nav button{flex-direction:row;justify-content:flex-start;gap:22px;height:40px;padding:0 12px;font-size:14px;text-align:left}\n.kazu-music-nav button.active,.kazu-music-nav button:hover{background:var(--music-chip)}\n.kazu-music-nav button.active{font-weight:600}\n.kazu-music-nav svg{flex:none;width:24px;height:24px}\n.kazu-music-nav hr{border:0;border-top:1px solid var(--border-color,#ddd);margin:12px 8px}\n.kazu-music-nav-label{display:none;font-size:16px;font-weight:600;padding:8px 12px}\n.kazu-music-expanded .kazu-music-nav-label{display:block}\n.kazu-music-feed{margin-left:var(--music-side);padding:0 24px 32px;min-width:0;max-width:none}\n.kazu-music-chips{position:sticky;top:56px;z-index:50;display:flex;gap:12px;align-items:center;overflow-x:auto;scrollbar-width:none;padding:12px 0 16px;background:var(--music-bg)}\n.kazu-music-chips::-webkit-scrollbar{display:none}\n.kazu-music-chips button{flex:none;border:0;border-radius:8px;background:var(--music-chip);color:inherit;padding:7px 12px;font-size:14px;font-weight:500;line-height:18px;cursor:pointer;white-space:nowrap}\n.kazu-music-chips button.active{color:var(--music-bg);background:var(--text-primary,#0f0f0f)}\n.kazu-music-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px 16px;padding:8px 0}\n@media(min-width:1640px){.kazu-music-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}\n@media(max-width:1100px){.kazu-music-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.kazu-music-card{display:block;text-align:left;min-width:0;color:inherit;background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;border-radius:0!important;cursor:pointer;font:inherit}\n.kazu-music-thumb{position:relative;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:var(--music-chip);display:grid;place-items:center}\n.kazu-music-thumb img{width:100%;height:100%;object-fit:cover;display:block}\n.kazu-music-thumb .kazu-music-placeholder{font-size:32px;color:var(--music-muted)}\n.kazu-music-duration{position:absolute;bottom:7px;right:7px;color:#fff;background:#000c;border-radius:4px;font-size:12px;line-height:18px;padding:0 4px}\n.kazu-music-detail{display:flex;gap:12px;padding-top:12px;min-width:0}\n.kazu-music-avatar{width:36px;height:36px;flex:none;border-radius:50%;overflow:hidden;background:var(--music-chip);display:grid;place-items:center;font-size:14px;font-weight:600}\n.kazu-music-avatar img{width:100%;height:100%;object-fit:cover}\n.kazu-music-meta{min-width:0}\n.kazu-music-card-title{font-size:16px;font-weight:600;line-height:22px;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;margin:0 0 4px}\n.kazu-music-byline,.kazu-music-stats{font-size:14px;color:var(--music-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.kazu-music-results{max-width:1120px;margin:0 auto;display:grid;gap:16px;padding:8px 0}\n.kazu-music-results .kazu-music-card{display:grid;grid-template-columns:minmax(220px,40%) minmax(0,1fr);gap:16px}\n.kazu-music-results .kazu-music-detail{padding:4px 0;gap:8px;align-items:flex-start;flex-direction:column}\n.kazu-music-results .kazu-music-card-title{font-size:18px;line-height:25px}\n.kazu-music-results .kazu-music-avatar{display:grid}\n.kazu-music-status{padding:28px 12px;color:var(--music-muted);font-size:14px;text-align:center}\n.kazu-music-status button,.kazu-music-back{border:0;border-radius:18px;padding:9px 16px;color:inherit;background:var(--music-chip);font-weight:500;cursor:pointer}\n.kazu-music-skeleton .kazu-music-thumb,.kazu-music-skeleton .kazu-music-line{background:var(--music-chip)}\n.kazu-music-line{display:block;height:14px;border-radius:8px;margin-top:12px;width:85%}\n.kazu-music-line.short{width:48%;margin-top:8px}\n.kazu-music-view.is-watching .kazu-music-nav{display:none}\n.kazu-music-view.is-watching .kazu-music-feed{margin-left:0}\n.kazu-music-watch{display:grid;grid-template-columns:minmax(0,1fr) minmax(290px,402px);gap:24px;max-width:1800px;margin:0 auto;padding:24px 0}\n.kazu-music-watch-primary{min-width:0}\n.kazu-music-watch-player{border-radius:12px;overflow:hidden;background:#000}\n.kazu-music-watch-player .video-wrapper{width:100%!important}\n.kazu-music-watch-title{font-size:20px;line-height:28px;font-weight:650;margin:14px 0 12px}\n.kazu-music-watch-info{display:flex;align-items:center;gap:12px;flex-wrap:wrap}\n.kazu-music-watch-info .kazu-music-back{margin-left:auto}\n.kazu-music-upnext{min-width:0;display:grid;align-content:start;gap:10px}\n.kazu-music-upnext h2{font-size:16px;margin:0 0 4px}\n.kazu-music-upnext .kazu-music-card{display:grid;grid-template-columns:minmax(110px,168px) minmax(0,1fr);gap:8px}\n.kazu-music-upnext .kazu-music-thumb{border-radius:8px}\n.kazu-music-upnext .kazu-music-detail{padding:0}\n.kazu-music-upnext .kazu-music-avatar{display:grid;width:28px;height:28px}\n.kazu-music-upnext .kazu-music-card-title{font-size:14px;line-height:19px}\n.kazu-music-upnext .kazu-music-byline,.kazu-music-upnext .kazu-music-stats{font-size:12px}\n.kazu-music-overlay{display:none}\n@media(max-width:1050px){.kazu-music-watch{grid-template-columns:minmax(0,1fr)}.kazu-music-upnext .kazu-music-card{grid-template-columns:minmax(128px,200px) minmax(0,1fr)}}\n@media(max-width:789px){\n.kazu-music-header.header-wrapper{padding:0 8px!important;gap:5px!important}\n.kazu-music-header .toggle-sidebar-button{flex-basis:32px;height:40px!important}\n.kazu-music-header .header-brand{padding:0 2px!important}\n.kazu-music-header .brand-name{display:none!important}\n.kazu-music-header .search-button{flex-basis:40px!important}\n.kazu-music-header .clear-button{right:40px!important}\n.kazu-music-header .kazu-music-header-action{margin:0!important;padding:6px!important;min-width:36px!important}\n.kazu-music-view{--music-side:0px!important}\n.kazu-music-nav{display:none}\n.kazu-music-expanded .kazu-music-nav{display:block;width:240px;z-index:995}\n.kazu-music-expanded .kazu-music-overlay{display:block;position:fixed;z-index:980;inset:56px 0 0;background:#0006;pointer-events:none}\n.kazu-music-feed{margin-left:0;padding:0 12px 24px}\n.kazu-music-chips{gap:8px;padding:10px 0 12px}\n.kazu-music-grid{gap:24px 12px}\n.kazu-music-results .kazu-music-card{grid-template-columns:minmax(110px,43%) minmax(0,1fr);gap:10px}\n.kazu-music-results .kazu-music-card-title{font-size:14px;line-height:20px}\n.kazu-music-watch{padding:12px 0}\n.kazu-music-watch-player{border-radius:8px}\n.kazu-music-card-title{font-size:14px;line-height:19px}\n.kazu-music-byline,.kazu-music-stats{font-size:12px}\n.kazu-music-avatar{width:30px;height:30px}\n.kazu-music-detail{gap:8px;padding-top:8px}\n}\n@media(max-width:480px){.kazu-music-grid{grid-template-columns:minmax(0,1fr);gap:24px}.kazu-music-thumb{border-radius:8px}.kazu-music-upnext .kazu-music-card{grid-template-columns:44% minmax(0,1fr)}}\n\n/* Music-only responsive layout: use the iframe's own viewport, not the parent. */\n.kazu-music-mobile-nav{display:none}\n.kazu-music-card,.kazu-music-nav button,.kazu-music-chips button,.kazu-music-back,.kazu-music-header button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}\n.kazu-music-card:focus-visible,.kazu-music-mobile-nav button:focus-visible,.kazu-music-nav button:focus-visible,.kazu-music-chips button:focus-visible{outline:2px solid var(--accent-color,#1683e7);outline-offset:2px}\n.kazu-music-view{width:100%;min-width:0}\n.kazu-music-watch-info strong,.kazu-music-card-title{overflow-wrap:anywhere}\n@media(max-width:789px){\n.kazu-music-header.header-wrapper{height:calc(56px + env(safe-area-inset-top,0px))!important;padding:env(safe-area-inset-top,0px) max(8px,env(safe-area-inset-right,0px)) 0 max(8px,env(safe-area-inset-left,0px))!important;gap:4px!important}\n#app:has(.kazu-music-shell){padding-top:calc(56px + env(safe-area-inset-top,0px))!important;padding-bottom:0!important}\n.kazu-music-header .toggle-sidebar-button{flex:0 0 44px!important;width:44px!important;height:44px!important;padding:10px!important}\n.kazu-music-header .header-brand{height:44px!important;min-width:32px!important}\n.kazu-music-header .brand-play-icon{width:28px!important;height:20px!important}\n.kazu-music-header .header-search{height:44px!important;min-width:0!important}\n.kazu-music-header .search-input{width:0!important;min-width:0!important;font-size:16px!important;padding-left:12px!important;padding-right:36px!important}\n.kazu-music-header .search-button{flex:0 0 44px!important;min-height:44px!important}\n.kazu-music-header .clear-button{right:44px!important;width:36px!important;min-height:44px!important}\n.kazu-music-header .kazu-music-header-action{min-height:44px!important;min-width:44px!important;padding:6px 8px!important;border:0!important;background:transparent!important}\n.kazu-music-header .suggestions-list{left:0!important;right:0!important;max-height:min(45vh,300px)!important;overscroll-behavior:contain}\n.kazu-music-header .suggestions-list li{min-height:44px!important;line-height:1.4;overflow-wrap:anywhere}\n.app-content.kazu-music-shell,.kazu-music-view{min-height:calc(100vh - 56px);min-height:calc(100dvh - 56px - env(safe-area-inset-top,0px))}\n.kazu-music-view{padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))}\n.kazu-music-nav{top:calc(56px + env(safe-area-inset-top,0px));bottom:0;overscroll-behavior:contain}\n.kazu-music-expanded .kazu-music-nav{display:block!important;width:min(280px,85vw);max-width:100%;padding:12px;z-index:995}\n.kazu-music-expanded .kazu-music-nav button{min-height:48px}\n.kazu-music-expanded .kazu-music-overlay{display:block!important;position:fixed;inset:calc(56px + env(safe-area-inset-top,0px)) 0 0;z-index:980;pointer-events:auto;border:0;border-radius:0;padding:0;background:#0007;touch-action:manipulation}\n.kazu-music-mobile-nav{display:flex;position:fixed;z-index:900;left:0;right:0;bottom:0;align-items:stretch;justify-content:space-around;min-height:56px;padding:4px max(6px,env(safe-area-inset-right,0px)) calc(4px + env(safe-area-inset-bottom,0px)) max(6px,env(safe-area-inset-left,0px));background:var(--music-bg);border-top:1px solid var(--border-color,#ddd)}\n.kazu-music-mobile-nav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;flex:1;min-width:44px;min-height:48px;padding:3px 2px;border:0;background:transparent;color:inherit;font-size:11px;line-height:1.25;cursor:pointer;touch-action:manipulation}\n.kazu-music-mobile-nav button.active{font-weight:700}\n.kazu-music-mobile-nav button.active svg{stroke-width:2.5}\n.kazu-music-mobile-nav svg{width:24px;height:24px}\nbody:has(.kazu-music-header .search-input:focus) .kazu-music-mobile-nav{display:none}\n.kazu-music-feed{margin:0!important;width:100%;padding:0 max(12px,env(safe-area-inset-right,0px)) 16px max(12px,env(safe-area-inset-left,0px))}\n.kazu-music-chips{top:calc(56px + env(safe-area-inset-top,0px));gap:8px;padding:8px 0 12px;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}\n.kazu-music-chips button{min-height:40px;padding:9px 13px}\n.kazu-music-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 12px}\n.kazu-music-results{max-width:100%;gap:18px}\n.kazu-music-watch{display:flex;flex-direction:column;gap:20px;padding:0;max-width:100%}\n.kazu-music-watch-primary{width:100%;min-width:0}\n.kazu-music-watch-player{width:100%;min-width:0;max-width:100%;border-radius:0}\n.kazu-music-watch-player .player-surface{border-radius:0!important}\n.kazu-music-watch-player .video-container{width:100%!important;max-width:100%!important}\n.kazu-music-watch-title{font-size:18px;line-height:24px;margin:12px 0}\n.kazu-music-watch-info{gap:10px}\n.kazu-music-watch-info .kazu-music-back{min-height:44px;margin-left:auto}\n.kazu-music-upnext{gap:14px}\n.kazu-music-upnext .kazu-music-card{grid-template-columns:minmax(0,44%) minmax(0,1fr);gap:10px}\n.kazu-music-status button{min-height:44px}\n}\n@media(max-width:600px){\n.kazu-music-grid,.kazu-music-results{grid-template-columns:minmax(0,1fr);gap:24px}\n.kazu-music-grid .kazu-music-card,.kazu-music-results .kazu-music-card{display:block}\n.kazu-music-grid .kazu-music-thumb,.kazu-music-results .kazu-music-thumb{border-radius:10px}\n.kazu-music-results .kazu-music-detail{flex-direction:row;align-items:flex-start;gap:10px;padding-top:10px}\n.kazu-music-results .kazu-music-avatar{display:grid}\n.kazu-music-card-title,.kazu-music-results .kazu-music-card-title{font-size:15px;line-height:21px}\n.kazu-music-avatar{width:36px;height:36px}\n.kazu-music-detail{gap:10px;padding-top:10px}\n.kazu-music-byline,.kazu-music-stats{font-size:13px;line-height:18px}\n.kazu-music-view.is-watching .kazu-music-feed{padding-left:0;padding-right:0}\n.kazu-music-watch-title,.kazu-music-watch-info,.kazu-music-upnext{padding-left:max(12px,env(safe-area-inset-left,0px));padding-right:max(12px,env(safe-area-inset-right,0px))}\n}\n@media(max-width:360px){.kazu-music-header .header-brand{display:none!important}.kazu-music-header .kazu-music-header-action{font-size:11px!important}.kazu-music-header .search-input{padding-left:9px!important}}\n@media(max-width:950px) and (orientation:landscape) and (max-height:500px){.kazu-music-view.is-watching .kazu-music-mobile-nav{display:none}.kazu-music-view.is-watching{padding-bottom:12px}}\n\n.kazu-music-results .kazu-music-detail{flex-direction:row;align-items:flex-start;gap:10px}\n.kazu-music-avatar img{display:block!important;min-width:0;min-height:0;object-fit:cover;opacity:1!important;visibility:visible!important}\n.kazu-music-upnext .kazu-music-detail{gap:6px}\n@media(max-width:400px){.kazu-music-upnext .kazu-music-avatar{width:24px;height:24px}}\n\n.kazu-bgm-page{max-width:900px;margin:0 auto;padding:24px 0 40px;min-width:0}\n.kazu-bgm-heading{display:flex;gap:18px;align-items:center;margin-bottom:20px}\n.kazu-bgm-heading img{width:96px;height:96px;border-radius:14px;object-fit:cover;background:var(--music-chip);flex:none}\n.kazu-bgm-heading h1{font-size:26px;margin:0 0 6px}\n.kazu-bgm-heading p{font-size:14px;color:var(--music-muted);margin:0}\n.kazu-bgm-player{position:sticky;top:calc(56px + env(safe-area-inset-top,0px));z-index:60;background:var(--music-bg);padding:14px;border:1px solid var(--border-color,#ddd);border-radius:14px;margin-bottom:16px}\n.kazu-bgm-now{display:grid;gap:3px;margin-bottom:10px;min-width:0}\n.kazu-bgm-now small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--music-muted)}\n.kazu-bgm-player audio{display:block;width:100%;height:54px}\n.kazu-bgm-controls{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}\n.kazu-bgm-controls button{min-height:44px;border:0;border-radius:24px;padding:8px 14px;color:inherit;background:var(--music-chip);font-size:13px;cursor:pointer;touch-action:manipulation}\n.kazu-bgm-controls button:disabled{opacity:.4;cursor:default}\n.kazu-bgm-controls button.kazu-bgm-active{background:var(--text-primary,#0f0f0f);color:var(--music-bg)}\n.kazu-bgm-error{font-size:13px;color:#c63838;margin:8px 0 0}\n.kazu-bgm-filter{width:100%;height:44px;border:1px solid var(--border-color,#ddd);border-radius:24px;background:var(--music-bg);color:inherit;padding:0 16px;font-size:16px;margin-bottom:12px}\n.kazu-bgm-list{display:grid;gap:4px}\n.kazu-bgm-row{display:flex;align-items:center;gap:12px;width:100%;min-width:0;padding:12px 10px;min-height:56px;border:0;border-radius:10px;background:transparent;color:inherit;text-align:left;cursor:pointer;touch-action:manipulation}\n.kazu-bgm-row.active,.kazu-bgm-row:hover{background:var(--music-chip)}\n.kazu-bgm-index{width:26px;text-align:center;color:var(--music-muted);flex:none}\n.kazu-bgm-name{min-width:0;flex:1;display:grid;gap:3px}\n.kazu-bgm-name strong{font-size:15px}\n.kazu-bgm-name small{font-size:12px;color:var(--music-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.kazu-bgm-size{font-size:12px;color:var(--music-muted);white-space:nowrap}\n@media(max-width:600px){.kazu-bgm-page{padding-top:12px}.kazu-bgm-heading img{width:70px;height:70px}.kazu-bgm-heading h1{font-size:22px}.kazu-bgm-player{padding:10px}.kazu-bgm-controls{gap:5px}.kazu-bgm-controls button{flex:1;padding:6px;font-size:12px}.kazu-bgm-size{display:none}.kazu-bgm-row{gap:8px}}\n\n.kazu-music-release{display:block;padding:12px 0;color:var(--music-muted);font-size:11px;text-align:right}\n@media(max-width:789px){.kazu-music-mobile-nav{display:flex!important}.kazu-music-mobile-nav button{flex:1 1 25%;min-width:0}body:has(.kazu-music-header .search-input:focus) .kazu-music-mobile-nav{display:none!important}}\n";

// Snapshot of the public GitHub folder explicitly selected for KazuMusic.
// No LINK BASE authentication, publication settings, or audio files are modified.
const KAZU_BGM_ARTWORK="https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/now-playing-square.jpg";
const KAZU_BGM_TRACKS=[{"path":"audio/bgm/redpandacompress_ScreenRecording_08-24-2026 16-53-59_1.mp3","filename":"redpandacompress_ScreenRecording_08-24-2026 16-53-59_1.mp3","size":3555559,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_08-24-2026%2016-53-59_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-25-2026 20-07-23_1.mp3","filename":"redpandacompress_ScreenRecording_11-25-2026 20-07-23_1.mp3","size":20069127,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-25-2026%2020-07-23_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-25-2026 20-49-49_1.mp3","filename":"redpandacompress_ScreenRecording_11-25-2026 20-49-49_1.mp3","size":5322851,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-25-2026%2020-49-49_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-28-2026 22-13-06_1.mp3","filename":"redpandacompress_ScreenRecording_11-28-2026 22-13-06_1.mp3","size":4917897,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-28-2026%2022-13-06_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-28-2026 22-28-04_1.mp3","filename":"redpandacompress_ScreenRecording_11-28-2026 22-28-04_1.mp3","size":6895262,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-28-2026%2022-28-04_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-28-2026 22-51-34_1.mp3","filename":"redpandacompress_ScreenRecording_11-28-2026 22-51-34_1.mp3","size":5072075,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-28-2026%2022-51-34_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-28-2026 23-08-00_1.mp3","filename":"redpandacompress_ScreenRecording_11-28-2026 23-08-00_1.mp3","size":6857646,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-28-2026%2023-08-00_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-29-2026 09-59-42_1.mp3","filename":"redpandacompress_ScreenRecording_11-29-2026 09-59-42_1.mp3","size":4848307,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-29-2026%2009-59-42_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-29-2026 10-09-20_1.mp3","filename":"redpandacompress_ScreenRecording_11-29-2026 10-09-20_1.mp3","size":7176131,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-29-2026%2010-09-20_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-29-2026 10-47-33_1.mp3","filename":"redpandacompress_ScreenRecording_11-29-2026 10-47-33_1.mp3","size":7778619,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-29-2026%2010-47-33_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-29-2026 11-07-44_1.mp3","filename":"redpandacompress_ScreenRecording_11-29-2026 11-07-44_1.mp3","size":6521607,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-29-2026%2011-07-44_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-29-2026 13-40-27_1.mp3","filename":"redpandacompress_ScreenRecording_11-29-2026 13-40-27_1.mp3","size":5935419,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-29-2026%2013-40-27_1.mp3"},{"path":"audio/bgm/upload-24b7a9959a9cbbe1f5b0b30f76ab3122fd68460003e79beb2809228eec8a56b7.mp3","filename":"upload-24b7a9959a9cbbe1f5b0b30f76ab3122fd68460003e79beb2809228eec8a56b7.mp3","size":3251348,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/upload-24b7a9959a9cbbe1f5b0b30f76ab3122fd68460003e79beb2809228eec8a56b7.mp3"},{"path":"audio/bgm/upload-2ae54dd5ca48654020385938f85d9df3a47dc73f45e7c26521456b2d9fec72ed.mp3","filename":"upload-2ae54dd5ca48654020385938f85d9df3a47dc73f45e7c26521456b2d9fec72ed.mp3","size":4490806,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/upload-2ae54dd5ca48654020385938f85d9df3a47dc73f45e7c26521456b2d9fec72ed.mp3"},{"path":"audio/bgm/upload-5d4ca649da449dfe7e222c7f8c1e709ad71499a6a180e18499b2fa972fea7f14.mp3","filename":"upload-5d4ca649da449dfe7e222c7f8c1e709ad71499a6a180e18499b2fa972fea7f14.mp3","size":4571054,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/upload-5d4ca649da449dfe7e222c7f8c1e709ad71499a6a180e18499b2fa972fea7f14.mp3"},{"path":"audio/bgm/upload-876e1de0a63625768947e0dcfb0af7be26616ab23ea774d660d95a98195edb57.mp3","filename":"upload-876e1de0a63625768947e0dcfb0af7be26616ab23ea774d660d95a98195edb57.mp3","size":5634969,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/upload-876e1de0a63625768947e0dcfb0af7be26616ab23ea774d660d95a98195edb57.mp3"},{"path":"audio/bgm/upload-c5c4784991fbf9746c68a63ee287c7c6c11593a7aaf826169a5961baf04c2a49.mp3","filename":"upload-c5c4784991fbf9746c68a63ee287c7c6c11593a7aaf826169a5961baf04c2a49.mp3","size":3649454,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/upload-c5c4784991fbf9746c68a63ee287c7c6c11593a7aaf826169a5961baf04c2a49.mp3"},{"path":"audio/bgm/upload-cdc43f7f400578295374dcc37d119f9c9bea9fb5153a0fb4d9c821e225e31f92.mp3","filename":"upload-cdc43f7f400578295374dcc37d119f9c9bea9fb5153a0fb4d9c821e225e31f92.mp3","size":3587387,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/upload-cdc43f7f400578295374dcc37d119f9c9bea9fb5153a0fb4d9c821e225e31f92.mp3"},{"path":"audio/bgm/upload-dca0cf841e814fe3539796550c8fd58fc6ea8747f807a0cd832416b02d9924f5.mp3","filename":"upload-dca0cf841e814fe3539796550c8fd58fc6ea8747f807a0cd832416b02d9924f5.mp3","size":4494568,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/upload-dca0cf841e814fe3539796550c8fd58fc6ea8747f807a0cd832416b02d9924f5.mp3"},{"path":"audio/bgm/upload-f9768652ea24dcea70c2115f38ba51f00dee7c70cc6f9f23e843da414f22049d.mp3","filename":"upload-f9768652ea24dcea70c2115f38ba51f00dee7c70cc6f9f23e843da414f22049d.mp3","size":4014960,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/upload-f9768652ea24dcea70c2115f38ba51f00dee7c70cc6f9f23e843da414f22049d.mp3"}];
// Shared read-only catalog. Only GitHub repository writers can change
// canonical names. The public application never sends mutation requests.
const KAZU_BGM_NAMES_URL="https://raw.githubusercontent.com/morigu812-svg/siatube/refs/heads/main/config/linkbase-bgm-names.json";
export function linkBaseBgmTracks(names=[]){
  const map=new Map();
  for(const row of Array.isArray(names)?names:[]){
    if(typeof row?.file!=="string"||typeof row?.name!=="string")continue;
    const name=row.name.trim();
    if(name&&name.length<=80)map.set(row.file,name);
  }
  return KAZU_BGM_TRACKS.map((track,index)=>({
    ...track,id:"bgm-"+(index+1),title:track.filename.replace(/\.mp3$/i,""),label:"BGM "+(index+1),displayName:map.get(track.filename)||"BGM "+(index+1)
  }));
}
export async function loadLinkBaseBgmNames(fetchImpl=globalThis.fetch,signal){
  const response=await fetchImpl(KAZU_BGM_NAMES_URL+"?refresh="+Date.now(),{cache:"no-store",signal});
  if(!response.ok)throw Error("曲名一覧を取得できませんでした。");
  const names=await response.json();
  if(!Array.isArray(names))throw Error("曲名一覧の形式が不正です。");
  return names;
}
export function linkBaseBgmNext(index,length,delta=1,wrap=false){
  if(!Number.isInteger(index)||!Number.isInteger(length)||length<1||!Number.isInteger(delta))return -1;
  const next=index+delta;
  return wrap?((next%length)+length)%length:next>=0&&next<length?next:-1;
}
export function createLinkBaseBgmView(h){
  return {name:"LinkBaseBgm",emits:["start-playback"],data(){return {tracks:linkBaseBgmTracks(),index:-1,query:"",error:"",playing:false,repeat:false,requestId:0,namesController:null}},computed:{
    current(){return this.tracks[this.index]||null},
    filtered(){const q=this.query.normalize("NFKC").trim().toLowerCase();return this.tracks.filter(row=>!q||(row.displayName+" "+row.title+" "+row.label).normalize("NFKC").toLowerCase().includes(q))}
  },
  mounted(){
    const controller=new AbortController();this.namesController=controller;
    void loadLinkBaseBgmNames(globalThis.fetch,controller.signal).then(names=>{
      if(controller.signal.aborted)return;
      const byFile=new Map(linkBaseBgmTracks(names).map(row=>[row.filename,row.displayName]));
      // Keep track identity and audio element unchanged while names arrive.
      for(const track of this.tracks)track.displayName=byFile.get(track.filename)||track.label;
    }).catch(()=>{});
  },
  beforeUnmount(){this.namesController?.abort();this.requestId++;const audio=this.$refs.audio;if(audio){audio.pause();audio.removeAttribute("src");audio.load()}},
  methods:{
    playTrack(index){
      const track=this.tracks[index],audio=this.$refs.audio;
      if(!track||!audio)return;
      this.$emit?.("start-playback");const req=++this.requestId;this.error="";this.index=index;
      if(audio.getAttribute("src")!==track.url){audio.src=track.url;audio.load()}
      // Preserve the actual tap/click activation on mobile Safari.
      try{
        const promise=audio.play();
        if(promise&&typeof promise.catch==="function")promise.catch(error=>{
          if(req!==this.requestId)return;
          this.error=kazuUserErrorMessage(error,"bgm");
        });
      }catch(error){if(req===this.requestId)this.error=kazuUserErrorMessage(error,"bgm")}
    },
    togglePlay(){const audio=this.$refs.audio;if(!audio)return;if(!audio.paused){audio.pause();return}this.playTrack(this.index<0?0:this.index)},
    move(delta,wrap=false){const next=linkBaseBgmNext(this.index,this.tracks.length,delta,wrap);if(next>=0)this.playTrack(next)},
    ended(){if(this.repeat){this.$refs.audio.currentTime=0;this.playTrack(this.index)}else this.move(1)},
    audioError(){if(this.index>=0){this.playing=false;this.error="音源を読み込めませんでした。通信を確認して別の曲を選択するか、再生し直してください。"}},
    formatSize(bytes){return (Number(bytes)/1048576).toFixed(1)+" MB"}
  },
  render(){
    const current=this.current;
    const icon=(name,fn,disabled=false,active=false)=>h("button",{type:"button",class:{"kazu-bgm-active":active},disabled,onClick:fn,"aria-label":name},name);
    return h("section",{class:"kazu-bgm-page"},[
      h("div",{class:"kazu-bgm-heading"},[h("img",{src:KAZU_BGM_ARTWORK,alt:"",loading:"lazy",onError:event=>{event.target.style.visibility="hidden"}}),h("div",null,[h("h1",null,"LINK BASE BGM"),h("p",null,this.tracks.length+"曲・GitHubの音源")])]),
      h("section",{class:"kazu-bgm-player","aria-label":"BGMプレーヤー"},[
        h("div",{class:"kazu-bgm-now"},[h("strong",null,current?current.displayName:"曲を選択してください"),current?h("small",{title:current.title},current.displayName===current.label?current.title:current.label):null]),
        h("audio",{ref:"audio",controls:true,preload:"none","aria-label":"音楽再生",onPlay:()=>{this.playing=true;this.error=""},onPause:()=>{this.playing=false},onEnded:()=>{this.playing=false;this.ended()},onError:this.audioError}),
        h("div",{class:"kazu-bgm-controls"},[
          icon("前の曲",()=>this.move(-1),this.index<=0),
          icon(this.playing?"一時停止":"再生",this.togglePlay),
          icon("次の曲",()=>this.move(1),this.index>=this.tracks.length-1),
          icon("リピート",()=>{this.repeat=!this.repeat},false,this.repeat)
        ]),
        this.error?h("p",{class:"kazu-bgm-error",role:"alert"},this.error):null
      ]),
      h("input",{class:"kazu-bgm-filter",type:"search",placeholder:"BGMを検索",value:this.query,onInput:event=>{this.query=event.target.value},"aria-label":"BGMを検索"}),
      h("div",{class:"kazu-bgm-list"},this.filtered.map(row=>{
        const i=this.tracks.indexOf(row);
        return h("button",{type:"button",class:["kazu-bgm-row",{active:i===this.index}],key:row.id,onClick:()=>this.playTrack(i),"aria-label":row.displayName+" "+row.title},[
          h("span",{class:"kazu-bgm-index"},i===this.index&&this.playing?"♫":String(i+1)),
          h("span",{class:"kazu-bgm-name"},[h("strong",null,row.displayName),h("small",null,row.displayName===row.label?row.title:row.label)]),
          h("small",{class:"kazu-bgm-size"},this.formatSize(row.size)),h("span",{"aria-hidden":"true"},"▶")
        ]);
      })),
      this.filtered.length?null:h("p",{class:"kazu-music-status"},"一致するBGMがありません。")
    ]);
  }};
}

const musicSections=[["","すべて"],["人気","人気"],["J-POP","J-POP"],["K-POP","K-POP"],["洋楽","洋楽"],["ロック","ロック"],["アニメ","アニメ"]];

const AI_PLAYLIST_KEY="kazu-music-ai-playlist-v1";
const AI_PLAYLIST_LIMIT=20;
const AI_MINIMUM_VIEWS=1000000;
const isPopularAiTrack=row=>musicViewCount(row)>=AI_MINIMUM_VIEWS;
const KAZU_MUSIC_SETTINGS_CSS="/* Readable KazuMusic settings, shared by both themes; no positioning changes. */\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-header{flex:0 0 auto;padding:16px 20px;gap:12px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-heading{min-width:0;display:grid;gap:3px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-heading h2{font-size:22px;font-weight:700;line-height:1.3}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-heading small{font-size:12px;line-height:1.5;color:var(--text-secondary)}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-header .close-button{flex:0 0 44px;width:44px;height:44px;min-height:44px;border:1px solid var(--border-color);border-radius:50%;background:var(--bg-secondary);font-size:19px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-content{min-height:0;gap:12px;padding:16px;overscroll-behavior:contain;scrollbar-width:thin}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section{box-sizing:border-box;flex:0 0 auto;min-width:0;display:flex;flex-direction:column;gap:10px;padding:14px;border:1px solid var(--border-color);border-radius:14px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section h3{font-size:16px;line-height:1.4;font-weight:700;margin:0 0 2px;letter-spacing:0}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section small{display:block;font-size:12px;line-height:1.6;color:var(--text-secondary);overflow-wrap:anywhere;margin:0}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section .setting-error{color:var(--danger)}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section label{font-size:14px;line-height:1.5;margin:0;min-width:0}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section label:has(>input[type=\"radio\"]),html[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section label:has(>input[type=\"checkbox\"]){display:flex;align-items:center;gap:10px;min-height:44px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section :is(input[type=\"radio\"],input[type=\"checkbox\"]){width:20px;height:20px;min-width:20px;flex:0 0 20px;margin:0;accent-color:var(--accent-color)}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section>label:has(>input[name=\"kazu-default-playback\"]),html[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-mode-row,html[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-design-choices>label{box-sizing:border-box;min-height:48px;padding:6px 11px;border:1px solid var(--border-color);border-radius:10px;background:var(--bg-primary);transition:none}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper :is(.settings-section>label,.kazu-settings-mode-row,.kazu-design-choices>label):has(input[type=\"radio\"]:checked){border-color:var(--accent-color);box-shadow:inset 0 0 0 1px var(--accent-color);font-weight:600}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-mode-row{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,46%);align-items:center;gap:8px!important;margin:0!important}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-mode-row label{min-height:40px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-mode-row select{box-sizing:border-box;width:100%!important;min-width:0!important;max-width:100%!important;min-height:42px;padding:6px 8px;border:1px solid var(--border-color);border-radius:8px;background:var(--bg-secondary);color:var(--text-primary);font-size:14px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-design-choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-design-choices>label{display:flex;align-items:center;gap:8px;overflow-wrap:anywhere}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .autoplay-setting-group{gap:6px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section .proxy-url-input{min-height:44px;padding:9px 10px;border-radius:8px;font-size:16px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section :is(.proxy-default-button,.proxy-jsonp-toggle,.proxy-check-retry){min-height:44px;align-self:flex-start;padding:8px 12px;border-radius:8px;font-size:13px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .proxy-check-status{width:100%;max-width:100%;margin:0;flex-wrap:wrap}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-footer{display:none}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper :is(button,input,select):focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}\n@media(max-width:789px){html[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-header{padding:12px 14px}html[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-content{padding:12px;gap:10px}html[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section{padding:12px}html[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-mode-row select{font-size:16px}}\n@media(max-width:430px){html[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-design-choices{grid-template-columns:1fr}html[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-mode-row{grid-template-columns:minmax(0,1fr) minmax(0,48%);padding:6px 8px}}\n@media(max-width:350px){html[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-mode-row{grid-template-columns:1fr}html[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-mode-row select{margin-bottom:4px}}\n";
const KAZU_MUSIC_NARROW_CSS="\n/* Narrow phones and resizable LINK BASE iframe: reserve text space before controls. */\n@media(max-width:789px){\nhtml[data-kazu-edition=\"music\"] body #app:has(.kazu-music-shell){padding-top:var(--kazu-mobile-header)!important;padding-bottom:0!important;}\nhtml[data-kazu-edition=\"music\"] body #app .kazu-music-header.header-wrapper{box-sizing:border-box;max-width:100%;background:var(--bg-primary,#fff)!important;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info{display:grid;grid-template-columns:36px minmax(0,1fr) auto;grid-template-areas:\"avatar channel back\" \"avatar stats back\";align-items:center;gap:4px 8px;min-width:0;max-width:100%;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info>.kazu-music-avatar{grid-area:avatar;width:36px;height:36px;align-self:center;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info>strong{grid-area:channel;display:block;min-width:0;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;overflow-wrap:normal;word-break:normal;line-height:1.4;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info>.kazu-music-stats{grid-area:stats;min-width:0;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info>.kazu-music-back{grid-area:back;min-width:0;max-width:100%;margin:0;white-space:nowrap;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-primary>.kazu-ai-actions{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1fr);align-items:center;gap:6px;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-primary>.kazu-ai-actions>span{min-width:0;white-space:nowrap;font-size:12px;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-primary>.kazu-ai-actions>button{min-width:0;margin:0;padding:6px 4px;white-space:nowrap;font-size:12px;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-mobile-nav{background:var(--bg-primary,#fff)!important;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-mini-controls strong{min-width:0;word-break:normal;overflow-wrap:anywhere;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-mini-controls button{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\n}\n@media(max-width:600px){\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header.header-wrapper{grid-template-columns:auto minmax(0,1fr) auto;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .header-brand{max-width:100%;min-width:0!important;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .brand-main{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}\n}\n@media(max-width:480px){\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info{grid-template-columns:36px minmax(0,1fr);grid-template-areas:\"avatar channel\" \"avatar stats\" \"back back\";gap:4px 8px;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info>.kazu-music-back{justify-self:stretch;width:100%;margin-top:6px;}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-card{grid-template-columns:minmax(0,36%) minmax(0,1fr);gap:8px;}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-detail{display:grid;grid-template-columns:20px minmax(0,1fr);gap:3px 5px;min-width:0;align-items:center;}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-meta{display:contents;}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-card-title{grid-column:1 / -1;grid-row:1;min-width:0;word-break:normal;overflow-wrap:anywhere;line-height:1.4;}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-avatar{grid-column:1;grid-row:2;width:20px;height:20px;}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-byline{grid-column:2;grid-row:2;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-stats{grid-column:2;grid-row:3;min-width:0;}\n}\n@media(max-width:350px){\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header.header-wrapper{padding-inline:max(6px,env(safe-area-inset-left,0px)) max(6px,env(safe-area-inset-right,0px))!important;column-gap:4px!important;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .kazu-music-header-action{min-width:48px!important;padding-inline:6px!important;font-size:12px!important;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .brand-name{font-size:14px!important;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-queue-heading{display:grid;grid-template-columns:minmax(0,1fr);}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-queue-heading .kazu-ai-actions>button{width:100%;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-heading{gap:10px;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-heading>div{min-width:0;overflow-wrap:anywhere;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-mini-controls{grid-template-columns:minmax(0,1fr);}\n}\n@media(max-width:260px){\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-card{grid-template-columns:minmax(0,1fr);}\n}\n";
const KAZU_MUSIC_PHONE_CSS="/* Smartphone-first KazuMusic layout; desktop and ordinary KazuTube remain unchanged. */\n@media (max-width:789px){\nhtml[data-kazu-edition=\"music\"]{--kazu-mobile-header:calc(56px + env(safe-area-inset-top,0px));--kazu-mobile-nav:calc(64px + env(safe-area-inset-bottom,0px));--kazu-phone-gutter:12px}\nhtml[data-kazu-edition=\"music\"] #app:has(.kazu-music-shell){padding-top:var(--kazu-mobile-header)!important;padding-bottom:0!important;max-width:100%;overflow-x:clip}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-shell{min-height:calc(100dvh - var(--kazu-mobile-header));width:100%;min-width:0;max-width:100%}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-view{min-height:calc(100dvh - var(--kazu-mobile-header));padding-bottom:var(--kazu-mobile-nav);width:100%;min-width:0;max-width:100%}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-feed:not(.kazu-music-docked){padding-left:max(var(--kazu-phone-gutter),env(safe-area-inset-left,0px));padding-right:max(var(--kazu-phone-gutter),env(safe-area-inset-right,0px));width:100%;min-width:0;max-width:100%}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .header-search{min-width:0;max-width:100%;left:auto!important;right:auto!important;transform:none!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .search-input{flex:1 1 0!important;width:0!important;min-width:0!important;height:44px!important;font-size:16px!important;padding-right:44px!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .search-button{flex:0 0 48px!important;min-width:48px!important;min-height:44px!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .clear-button{right:48px!important;width:44px!important;height:44px!important;min-height:44px!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .suggestions-list{top:100%;max-height:min(44dvh,320px)!important;border-radius:0 0 12px 12px;overflow-y:auto;overscroll-behavior:contain;z-index:1050}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .suggestions-list li{display:flex;align-items:center;padding:10px 12px;font-size:15px;min-height:44px!important;white-space:normal}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-nav{top:var(--kazu-mobile-header);bottom:0;padding-bottom:env(safe-area-inset-bottom,0px)}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-expanded .kazu-music-overlay{inset:var(--kazu-mobile-header) 0 0;pointer-events:auto}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-mobile-nav{display:flex!important;position:fixed;inset:auto 0 0;box-sizing:border-box;min-height:var(--kazu-mobile-nav);height:var(--kazu-mobile-nav);gap:0;padding:4px max(4px,env(safe-area-inset-right,0px)) calc(4px + env(safe-area-inset-bottom,0px)) max(4px,env(safe-area-inset-left,0px));border-top:1px solid var(--border-color);z-index:900;background:var(--music-bg)}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-mobile-nav button{flex:1 1 0!important;min-width:0!important;min-height:48px;gap:4px;padding:4px 1px;font-size:11px!important;line-height:1.2;white-space:nowrap;color:var(--text-primary);border-radius:10px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-mobile-nav button.active{background:var(--music-chip);font-weight:700}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-mobile-nav button svg{width:23px;height:23px;flex:none}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-chips{top:var(--kazu-mobile-header);gap:8px;padding:10px 0;background:var(--music-bg);max-width:100%;overscroll-behavior-x:contain}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-chips button{min-height:44px;padding:8px 13px;font-size:14px;border-radius:10px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-mobile-page-title{display:block;font-size:20px;line-height:1.35;overflow-wrap:anywhere;margin:12px 0 4px;font-weight:700}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-grid{gap:22px 12px;padding:8px 0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-grid .kazu-music-card{width:100%;min-width:0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-thumb{width:100%;min-width:0;aspect-ratio:16/9;border-radius:12px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-grid .kazu-music-detail{gap:10px;padding:10px 0 0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-card-title{font-size:15px;line-height:1.4;font-weight:600;overflow-wrap:anywhere}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-meta{min-width:0;flex:1;overflow:hidden}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-byline,html[data-kazu-edition=\"music\"] #app .kazu-music-stats{font-size:13px;line-height:1.4}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext){display:grid;grid-template-columns:minmax(0,1fr);gap:12px;max-width:100%;min-width:0}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-card{display:grid;grid-template-columns:minmax(0,39%) minmax(0,1fr);gap:11px;align-items:start;min-width:0;width:100%}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-thumb{border-radius:9px}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-detail{display:flex;align-items:flex-start;gap:7px;padding:1px 0;min-width:0}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-avatar{width:24px;height:24px;flex:0 0 24px}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-card-title{font-size:14px;line-height:1.4;-webkit-line-clamp:3;margin-bottom:4px}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) :is(.kazu-music-byline,.kazu-music-stats){font-size:12px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-results .kazu-music-skeleton{display:grid;grid-template-columns:minmax(0,39%) minmax(0,1fr);grid-template-rows:1fr 1fr;gap:0 11px;align-items:center}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-results .kazu-music-skeleton .kazu-music-thumb{grid-column:1;grid-row:1 / 3}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-results .kazu-music-skeleton .kazu-music-line{grid-column:2;margin-top:0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-status{padding:24px 12px;font-size:14px;line-height:1.6;overflow-wrap:anywhere}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-status button,html[data-kazu-edition=\"music\"] #app .kazu-music-back{min-height:44px;white-space:normal}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-playlist{padding:14px!important;gap:12px;margin:12px 0 18px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-playlist h1{font-size:20px;line-height:1.4}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-playlist p{font-size:14px;line-height:1.6;overflow-wrap:anywhere}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-playlist textarea{font-size:16px;line-height:1.55;min-height:124px;max-width:100%;width:100%}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-actions{gap:8px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-actions button{min-height:44px;max-width:100%;white-space:normal;line-height:1.3}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-queue-heading{flex-wrap:wrap;gap:10px;margin-bottom:12px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-queue-heading h2{font-size:18px;line-height:1.4}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch{display:flex;flex-direction:column;gap:18px;padding:0 0 12px;width:100%;max-width:100%;min-width:0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-primary{width:100%;min-width:0;max-width:100%}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-player{width:100%;min-width:0;max-width:100%;overflow:hidden;border-radius:10px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-player :is(.video-wrapper,.player-surface,.video-container){width:100%!important;min-width:0;max-width:100%!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-player [role=\"alert\"]{max-width:100%;max-height:100%;overflow:auto;overflow-wrap:anywhere;font-size:13px;line-height:1.45}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-player [role=\"alert\"] button{min-height:40px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-title{font-size:18px;line-height:1.45;margin:12px 0 8px;overflow-wrap:anywhere}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info{gap:8px;min-width:0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info strong{flex:1;min-width:0;overflow-wrap:anywhere;font-size:14px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info .kazu-music-back{margin-left:auto}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-upnext h2{font-size:18px;margin:8px 0 4px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked{position:fixed!important;left:max(8px,env(safe-area-inset-left,0px));right:max(8px,env(safe-area-inset-right,0px));bottom:calc(var(--kazu-mobile-nav) + 8px);width:auto!important;max-width:480px;margin:0 auto!important;padding:8px!important;z-index:980;border-radius:14px;box-shadow:0 3px 14px #0003}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-watch{display:block!important;padding:0!important;margin:0!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-watch-primary{display:grid;grid-template-columns:minmax(0,42%) minmax(0,1fr);grid-template-areas:'video controls' 'queue queue';gap:6px 10px;align-items:center}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-watch-primary:not(:has(>.kazu-ai-actions)){grid-template-areas:'video controls'}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-watch-player{grid-area:video;max-height:none;overflow:hidden;border-radius:8px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-mini-controls{grid-area:controls;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;padding:0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-mini-controls strong{grid-column:1 / -1;font-size:13px;line-height:1.35;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-mini-controls button{min-height:44px;padding:6px 4px;font-size:12px;border-radius:8px;line-height:1.2}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-ai-actions{grid-area:queue;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:0!important;align-items:center;font-size:12px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-ai-actions button{padding:6px 4px;font-size:12px;border-radius:8px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-view.has-docked-player .kazu-music-feed:not(.kazu-music-docked){padding-bottom:190px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-page{width:100%;min-width:0;padding:16px 0 20px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-heading{gap:12px;margin:0 0 14px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-heading img{width:64px;height:64px;flex:0 0 64px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-heading h1{font-size:20px;line-height:1.35;overflow-wrap:anywhere}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-heading p{font-size:13px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-player{top:var(--kazu-mobile-header);padding:12px;border-radius:12px;min-width:0;max-width:100%;margin-bottom:12px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-now strong{font-size:15px;overflow-wrap:anywhere}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-player audio{width:100%;max-width:100%;min-width:0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-controls{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-controls button{min-height:44px;min-width:0;padding:7px 4px;border-radius:10px;font-size:12px;white-space:normal}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-filter{min-height:44px;font-size:16px;max-width:100%;min-width:0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-row{min-height:60px;padding:10px 6px;gap:10px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-name strong{font-size:14px;line-height:1.45;overflow-wrap:anywhere}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-name small{font-size:12px;line-height:1.4}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-error{overflow-wrap:anywhere;font-size:13px;line-height:1.5}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-content{overscroll-behavior:contain;min-height:0}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section select{font-size:16px;min-width:0;max-width:100%}\nhtml[data-kazu-edition=\"music\"] body:has(.kazu-music-header .search-input:focus) #app .kazu-music-mobile-nav{display:none!important}\nhtml[data-kazu-edition=\"music\"] body:has(.kazu-music-header .search-input:focus) #app .kazu-music-docked{opacity:0;pointer-events:none}\n}\n@media (max-width:600px){\nhtml[data-kazu-edition=\"music\"]{--kazu-mobile-header:calc(108px + env(safe-area-inset-top,0px))}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header.header-wrapper{display:grid!important;grid-template-columns:44px minmax(0,1fr) auto;grid-template-rows:44px 44px;align-content:center;gap:4px 6px!important;box-sizing:border-box;height:var(--kazu-mobile-header)!important;padding:calc(6px + env(safe-area-inset-top,0px)) max(10px,env(safe-area-inset-right,0px)) 6px max(10px,env(safe-area-inset-left,0px))!important;border-bottom:1px solid var(--border-color)!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .toggle-sidebar-button{grid-column:1;grid-row:1;width:44px!important;height:44px!important;margin:0!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .header-brand{grid-column:2;grid-row:1;display:flex!important;justify-self:start;justify-content:flex-start;align-items:center;min-width:0!important;width:auto!important;height:44px!important;padding:0!important;gap:7px!important;max-width:100%;overflow:hidden}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .brand-name{display:block!important;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:18px!important;line-height:1.2}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .brand-play-icon{width:28px!important;height:20px!important;flex:none}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .kazu-music-header-action{grid-column:3;grid-row:1;justify-self:end;width:auto;min-width:64px!important;min-height:44px!important;font-size:14px!important;white-space:nowrap;border-radius:10px!important;padding:6px 10px!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .header-search{grid-column:1 / -1;grid-row:2;width:100%!important;max-width:none!important;height:44px!important;margin:0!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-grid{grid-template-columns:minmax(0,1fr);gap:22px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-grid .kazu-music-card-title{font-size:16px;line-height:1.4}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-grid .kazu-music-avatar{width:36px;height:36px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-view.is-watching .kazu-music-feed:not(.kazu-music-docked){padding-left:0!important;padding-right:0!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-view.is-watching .kazu-music-watch-player{border-radius:0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-view.is-watching :is(.kazu-music-watch-title,.kazu-music-watch-info,.kazu-music-upnext,.kazu-music-watch-primary>.kazu-ai-actions){padding-left:max(12px,env(safe-area-inset-left,0px));padding-right:max(12px,env(safe-area-inset-right,0px))}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal{box-sizing:border-box!important;inset:max(8px,env(safe-area-inset-top,0px)) max(8px,env(safe-area-inset-right,0px)) max(8px,env(safe-area-inset-bottom,0px)) max(8px,env(safe-area-inset-left,0px))!important;width:auto!important;max-width:none!important;height:auto!important;max-height:none!important;margin:0!important;padding:0!important;border-radius:16px!important;overflow:hidden}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-header{padding:12px 14px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-content{padding:12px;gap:12px}\n}\n@media(max-width:350px){\nhtml[data-kazu-edition=\"music\"]{--kazu-phone-gutter:9px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .brand-name{font-size:16px!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-mobile-nav button{font-size:10px!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-watch-primary{grid-template-columns:minmax(0,38%) minmax(0,1fr)}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-controls{grid-template-columns:repeat(2,minmax(0,1fr))}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-detail{gap:5px}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-avatar{width:20px;height:20px;flex-basis:20px}\n}\n@media(max-width:789px) and (orientation:landscape) and (max-height:450px){\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-player{position:relative;top:auto}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-view.is-watching{padding-bottom:var(--kazu-mobile-nav)!important}\n}\n@media(min-width:790px){html[data-kazu-edition=\"music\"] #app .kazu-mobile-page-title{display:none}}\n";
const KAZU_MUSIC_PERSISTENT_CSS=".kazu-music-docked{position:fixed!important;bottom:12px;right:12px;width:min(340px,calc(100vw - 24px));margin:0!important;padding:8px!important;background:var(--music-bg);border:1px solid var(--border-color,#ddd);border-radius:12px;box-shadow:0 3px 18px #0003;z-index:980}\n.kazu-music-docked .kazu-music-watch{display:block!important;margin:0!important;padding:0!important}\n.kazu-music-docked .kazu-music-watch-player{max-height:190px;overflow:auto}\n.kazu-music-mini-controls{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding-top:6px}\n.kazu-music-mini-controls strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1 1 100%;font-size:13px}\n.kazu-music-view.has-docked-player .kazu-music-feed:not(.kazu-music-docked){padding-bottom:300px}\n.kazu-bgm-offscreen{display:none!important}\n@media(max-width:789px){.kazu-music-docked{bottom:calc(68px + env(safe-area-inset-bottom,0px));width:min(260px,calc(100vw - 20px));right:10px}.kazu-music-docked .kazu-music-watch-player{max-height:140px}.kazu-music-view.has-docked-player .kazu-music-feed:not(.kazu-music-docked){padding-bottom:260px}}";
const AI_PREFERENCE_LIMIT=8;
const KAZU_AI_PLAYLIST_CSS="html[data-kazu-edition='music'] .kazu-ai-playlist{display:grid;gap:12px;margin:14px 0 20px;padding:16px;border:1px solid var(--border-color);border-radius:16px;background:var(--bg-secondary);min-width:0} .kazu-ai-playlist h1{font-size:22px;margin:0} .kazu-ai-playlist p{margin:0;line-height:1.5;color:var(--text-secondary)} .kazu-ai-playlist textarea{box-sizing:border-box;width:100%;min-height:112px;resize:vertical;border:1px solid var(--border-color);border-radius:12px;background:var(--bg-primary);color:var(--text-primary);font:inherit;font-size:16px;padding:12px} .kazu-ai-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center} .kazu-ai-actions button{appearance:none;border:1px solid var(--border-color);border-radius:22px;background:var(--bg-primary);color:var(--text-primary);padding:10px 16px;min-height:44px;font:inherit;font-weight:600;cursor:pointer} .kazu-ai-actions .kazu-ai-primary{background:var(--text-primary);color:var(--bg-primary)} .kazu-ai-actions button:disabled{opacity:.45;cursor:default} .kazu-ai-playlist .kazu-ai-warning{color:var(--text-primary)} .kazu-ai-queue-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 12px} .kazu-ai-queue-heading h2{margin:0;font-size:18px} @media(max-width:789px){html[data-kazu-edition='music'] .kazu-music-mobile-nav button{flex:1 1 0;min-width:0;font-size:10px} .kazu-ai-playlist{padding:12px!important} .kazu-ai-actions button{flex:1 1 auto;padding:9px 12px}}";

function preferenceKey(value){return String(value||"").normalize("NFKC").toLowerCase().replace(/[\s\p{P}\p{S}]+/gu,"");}
export function parseMusicPreferences(value){
  const terms=[],seen=new Set();
  for(const item of String(value||"").split(/[\r\n,、，;；]+/)){
    const term=item.trim(),key=preferenceKey(term);
    if(!key||seen.has(key))continue;
    if(term.length>100)throw Error("1つの曲名・歌手名は100文字以内で入力してください。");
    seen.add(key);terms.push(term);
  }
  if(!terms.length)throw Error("好きな曲名や歌手名を入力してください。");
  if(terms.length>AI_PREFERENCE_LIMIT)throw Error("一度に入力できるのは8件までです。");
  return terms;
}
function preferenceScore(row,term){
  const key=preferenceKey(term),title=preferenceKey(row.title),channel=preferenceKey(row.channel);
  return (channel===key?8:channel.includes(key)?5:0)+(title.includes(key)?6:0);
}
function musicRequestDenied(error){return [401,403,429].includes(Number(error?.status))||/RATE_LIMIT|CHALLENGE_REQUIRED|DENIED|FORBIDDEN/i.test(String(error?.code||""));}
function mergePlaylistGroups(groups,limit=AI_PLAYLIST_LIMIT){
  const result=[],seen=new Set(),indices=groups.map(()=>0);
  while(result.length<limit){
    let advanced=false;
    for(let g=0;g<groups.length&&result.length<limit;g++){
      const rows=groups[g];
      while(indices[g]<rows.length){
        const row=rows[indices[g]++];
        if(seen.has(row.id))continue;
        seen.add(row.id);result.push(row);advanced=true;break;
      }
    }
    if(!advanced)break;
  }
  return result;
}
// Recommendation-based playlist generator. Only real, eligible music videos
// returned by the existing authorized API are used; no invented video IDs.
export async function generateMusicPlaylist(input,{search,fetchVideo,signal,onProgress=()=>{},limit=AI_PLAYLIST_LIMIT}={}){
  const terms=parseMusicPreferences(input),groups=[],seedIds=new Set();
  if(typeof search!=="function")throw Error("検索機能を利用できません。");
  let warning="",stopped=false,lastFailure=null;
  const check=()=>{if(signal?.aborted)throw new DOMException("Aborted","AbortError");};
  const options={signal,retries:1,timeout:15000,onRequestState:phase=>{if(phase==="cooldown"||phase==="retrying")onProgress("通信の回復を待っています。回復後に自動で再開します。");else if(phase==="fetching")onProgress("曲の情報を取得しています…");}};
  const notice=error=>{
    warning=kazuUserErrorMessage(error,"ai");lastFailure=error;
    stopped=musicRequestDenied(error);
  };
  for(let i=0;i<terms.length&&!stopped;i++){
    check();onProgress("好みを分析中 ("+(i+1)+"/"+terms.length+")");
    try{
      const data=await search({query:terms[i]+" official music video",token:null},options);
      check();
      const rows=musicVideoRows(data).filter(isPopularAiTrack).sort((a,b)=>b.viewCount-a.viewCount||preferenceScore(b,terms[i])-preferenceScore(a,terms[i]));
      if(rows.length){groups.push(rows);seedIds.add(rows[0].id);}
    }catch(error){check();notice(error);}
  }
  // At most two related-video calls, sequentially. The API may retry temporary
  // limits within its bounded budget; stop on terminal refusals and keep partial results.
  const related=[];
  if(typeof fetchVideo==="function"&&!stopped){
    let count=0;
    for(const id of [...seedIds].slice(0,2)){
      check();onProgress("関連する曲を選んでいます ("+(++count)+"/"+Math.min(seedIds.size,2)+")");
      try{
        const data=await fetchVideo(id,options);
        check();
        const candidates=data?.["Related-videos"]?.relatedVideos||data?.relatedVideos||[];
        related.push(...musicVideoRows(candidates).filter(isPopularAiTrack));
      }catch(error){check();notice(error);if(stopped)break;}
    }
  }
  const direct=mergePlaylistGroups(groups,limit);
  if(!direct.length){if(lastFailure)throw lastFailure;return {rows:[],warning:""};}
  const rows=[],seen=new Set(direct.map(row=>row.id)),relatedOnly=[];
  for(const row of related.sort((a,b)=>b.viewCount-a.viewCount)){if(seen.has(row.id))continue;seen.add(row.id);relatedOnly.push(row);}
  // Keep at least three matching tracks before introducing related discovery.
  const maximum=Math.max(1,Math.min(AI_PLAYLIST_LIMIT,Number(limit)||AI_PLAYLIST_LIMIT));
  let d=0,r=0;
  while(rows.length<maximum&&(d<direct.length||r<relatedOnly.length)){
    if(d<direct.length&&(rows.length%4!==3||r>=relatedOnly.length))rows.push(direct[d++]);
    else if(r<relatedOnly.length)rows.push(relatedOnly[r++]);
    else if(d<direct.length)rows.push(direct[d++]);
  }
  return {rows,warning};
}
function aiPublicImage(value){return /^https:\/\/(?:i[1-4]?\.ytimg\.com|img\.youtube\.com|yt3\.ggpht\.com|yt3\.googleusercontent\.com|lh3\.googleusercontent\.com)\//i.test(value||"")&&!/[?&](?:guard_sid|token|signature|sig)=/i.test(value)?value:"";}
function loadAiPlaylist(storage){
  try{
    const data=JSON.parse((storage??globalThis.localStorage).getItem(AI_PLAYLIST_KEY)||"null");
    if(!data||!Array.isArray(data.rows))return {prompt:"",rows:[]};
    const seen=new Set(),rows=[];
    for(const row of data.rows.slice(0,AI_PLAYLIST_LIMIT)){
      if(!row||!/^[A-Za-z0-9_-]{11}$/.test(row.id)||seen.has(row.id)||typeof row.title!=="string"||!isPopularAiTrack(row))continue;
      seen.add(row.id);
      const clean={id:row.id,title:row.title,channel:String(row.channel||""),channelId:String(row.channelId||""),duration:String(row.duration||""),stats:String(row.stats||""),viewCount:musicViewCount(row),thumbnail:aiPublicImage(row.thumbnail),avatar:aiPublicImage(row.avatar)};
      const thumbnailSources=musicThumbnailSources(clean,clean.id),avatarSources=musicAvatarSources(clean);
      rows.push({...clean,thumbnailSources,avatarSources,thumbnail:thumbnailSources[0]||"",avatar:avatarSources[0]||""});
    }
    return {prompt:typeof data.prompt==="string"?data.prompt.slice(0,1000):"",rows};
  }catch{return {prompt:"",rows:[]};}
}
function saveAiPlaylist(prompt,rows,storage){
  try{
    const clean=rows.slice(0,AI_PLAYLIST_LIMIT).filter(isPopularAiTrack).map(({id,title,channel,channelId,duration,stats,viewCount,thumbnail,avatar})=>({id,title,channel,channelId,duration,stats,viewCount,thumbnail:aiPublicImage(thumbnail),avatar:aiPublicImage(avatar)}));
    (storage??globalThis.localStorage).setItem(AI_PLAYLIST_KEY,JSON.stringify({prompt,rows:clean}));return true;
  }catch{return false;}
}

function musicHistoryRead(){
  try{const value=JSON.parse(localStorage.getItem("kazu-music-history-v1")||"[]");return Array.isArray(value)?value.filter(row=>row&&/^[A-Za-z0-9_-]{11}$/.test(row.id||"")).slice(0,150):[]}catch{return []}
}
function musicHistoryAdd(row){
  const {thumbnailSources,avatarSources,avatarFailedSources,avatarLookupDone,...record}=row;
  // Persist only public image locations, never expiring authenticated image URLs.
  const publicUrl=value=>/^https:\/\/(?:i[1-4]?\.ytimg\.com|img\.youtube\.com|yt3\.ggpht\.com|yt3\.googleusercontent\.com|lh3\.googleusercontent\.com)\//i.test(value||"")&&!/[?&](?:guard_sid|token|signature|sig)=/i.test(value)?value:"";
  record.thumbnail=publicUrl(row.thumbnail);record.avatar=publicUrl(row.avatar);
  try{localStorage.setItem("kazu-music-history-v1",JSON.stringify([record,...musicHistoryRead().filter(item=>item.id!==row.id)].slice(0,150)))}catch{}
}
function musicNavIcon(h,name){
  const paths={sparkles:"M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z",search:"M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14m5-2 5 5",home:"M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z",popular:"M12 22c4.5 0 7-3 7-7 0-3-2-6-4-8 0 3-2 4-3 5 0-5-3-8-5-10 1 5-2 8-2 13 0 4 3 7 7 7z",music:"M9 18V5l11-2v13 M9 18a3 3 0 1 1-3-3c1 0 2 .4 3 1 M20 16a3 3 0 1 1-3-3c1 0 2 .4 3 1",history:"M3 11a9 9 0 1 1 2.2 6.4 M3 5v6h6 M12 7v5l4 2"};
  return h("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":1.8,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[h("path",{d:paths[name]||paths.music})]);
}
// Public video metadata only. Keep exact song and artist aliases separate from fuzzy API results.
const musicIndex=[
["Ado|アド","唱|Show","pgXpM4l_MwI"],
["Ado|アド","うっせぇわ|Usseewa","Qp3b-RXtz4w"],
["Ado|アド","踊|Odo","YnSW8ian29w"],
["Ado|アド","新時代|New Genesis","1FliVTcX8bQ"],
["Ado|アド","逆光|Backlight","gt-v_YCkaMY"],
["YOASOBI|ヨアソビ","アイドル|Idol","ZRtdQ81jPUQ"],
["YOASOBI|ヨアソビ","群青|Gunjo","Y4nEEZwckuU"],
["Kenshi Yonezu 米津玄師|米津玄師|Kenshi Yonezu","Lemon","SX_ViT4Ra7k"],
["Kenshi Yonezu 米津玄師|米津玄師|Kenshi Yonezu","KICK BACK","M2cckDmNLMI"],
["Kenshi Yonezu 米津玄師|米津玄師|Kenshi Yonezu","IRIS OUT","LmZD-TU96q4"],
["Mrs. GREEN APPLE|ミセス","ライラック","QjrkrVmC-8M"],
["Mrs. GREEN APPLE|ミセス","青と夏","m34DPnRUfMU"],
["Vaundy","怪獣の花唄","UM9XNpgrqVk"],
["King Gnu official YouTube channel|King Gnu|キングヌー","白日","ony539T074w"],
["OFFICIAL HIGE DANDISM|Official髭男dism|髭男|ヒゲダン","Pretender","TQ8WlA2GXbk"],
["Fujii Kaze|藤井風","きらり|Kirari","TcLLpZBWsck"],
["あいみょん|Aimyon","マリーゴールド|Marigold","0xSiBpUdW4E"]
];
function indexedMusic(query){
  const key=s=>s.normalize("NFKC").toLowerCase().replace(/(?:official\s*music\s*video|music\s*video|ミュージックビデオ|mv)$/i,"").replace(/[\s「」『』【】.・\-]/g,"");
  const q=key(query.trim());
  return musicIndex.flatMap(([artist,song,videoId])=>{
    const names=artist.split("|"),titles=song.split("|");
    if(!q||!names.some(a=>titles.some(t=>[a,t,a+t,t+a].some(s=>key(s)===q))))return [];
    return [{videoId,title:names[0]+"「"+titles[0]+"」",channelName:names[0],isMusicVideo:true}];
  });
}
const recentMusicVideos=new Map();
async function searchMusicWithFallback(run,trends,history,rows,input,options,query,channel){
  if(!query||input.token)return run(input,options);
  const norm=v=>String(v||"").normalize("NFKC").toLowerCase().replace(/\s+/g,"");
  const terms=query.trim().split(/\s+/).map(norm).filter(t=>!["mv","official","music","video"].includes(t));
  const indexed=rows(indexedMusic(query));
  const score=item=>{
    const label=(item.title+" "+item.channel).normalize("NFKC").toLowerCase();
    return terms.reduce((n,t)=>n+Number(/^[a-z]{1,4}$/.test(t)?new RegExp("(?:^|[^a-z])"+t+"(?:$|[^a-z])").test(label):norm(label).includes(t)),0);
  };
  const mv=new Map(),other=new Map();
  const clean=s=>norm(s).replace(/[「」『』【】()"'・.\-]/g,"");
  const exact=x=>terms.length&&terms.every(t=>norm(x.channel)===t||x.title.normalize("NFKC").toLowerCase().split(/[「」『』【】()"'\s/|:：\-]+/).includes(t)||clean(x.title)===clean(t));
  const secondary=x=>/メドレー|作業用|歌ってみた|cover\b|playlist|ランキング|THE FIRST TAKE|ライブ映像|DOME TOUR|広告なし|切り抜き|合唱曲|カバー|弾いてみた|踊ってみた/i.test(x.title)||x.duration?.split(":").length===3;
  let error,last,artist,blocked=false;
  const queries=indexed.length?[indexed.length>1?input.query:query]:/(?:\bmv\b|music\s*video|ミュージックビデオ)/i.test(query)?[query]:[query,input.query];
  for(const keyword of queries){
    if(options.signal.aborted)throw options.signal.reason;
    try{
      last=await run({query:keyword,token:null},{...options,retries:indexed.length?0:1,timeout:indexed.length?6500:12000});
      if(options.signal.aborted)throw options.signal.reason;
      const top=Array.isArray(last)?last:last?.items||last?.results||last?.videos||[];
      const raw=Array.isArray(top)?top.flatMap(x=>Array.isArray(x?.items)?[x,...x.items]:[x]):[];
      const candidates=raw.filter(Boolean).map(x=>({...x,videoId:x.videoId||x.id?.videoId||x.id,channelName:x.channelName||x.channel?.name||x.author?.name||x.channelTitle||x.author, title:x.title||x.name}));
      for(const x of raw){
        const name=x?.channelName||x?.channel?.name||x?.author?.name||(x?.type==="channel"?x.title:x?.channel);
        const id=x?.channelId||x?.channel?.id||x?.authorId||(x?.type==="channel"?x.id:"");
        if(typeof name==="string"&&terms.includes(norm(name))&&/^UC[\w-]{22}$/.test(id))artist={id,name};
      }
      for(const item of rows(candidates))if(!mv.has(item.id))mv.set(item.id,item);
      for(const item of rows(candidates,true))if(!other.has(item.id))other.set(item.id,item);
      if([...mv.values()].filter(x=>exact(x)&&!secondary(x)).length>=3)break;
    }catch(e){
      if(options.signal.aborted)throw e;
      error=e;
      if([401,403,429].includes(Number(e.status))||e.retryable||["RATE_LIMITED","CHALLENGE_REQUIRED"].includes(e.code)){blocked=true;break;}
    }
  }
  // Retry once only when every search failed without usable results.
  if(!indexed.length&&!last&&error&&!blocked&&!options.signal.aborted&&
     ![400,404,422].includes(Number(error.status))&&
     ![...recentMusicVideos.values()].some(exact)){
    await new Promise((resolve,reject)=>{
      const stop=()=>{clearTimeout(timer);reject(options.signal.reason||error)};
      const timer=setTimeout(()=>{options.signal.removeEventListener("abort",stop);resolve()},1500);
      options.signal.addEventListener("abort",stop,{once:true});
    });
    if(options.signal.aborted)throw options.signal.reason;
    try{
      last=await run({query,token:null},{...options,retries:0,timeout:10000});
      for(const item of rows(last))mv.set(item.id,item);
      for(const item of rows(last,true))other.set(item.id,item);
      error=null;
    }catch(e){
      if(options.signal.aborted)throw e;
      error=e;blocked=[401,403,429].includes(Number(e.status))||["RATE_LIMITED","CHALLENGE_REQUIRED"].includes(e.code);
    }
  }
  if(artist&&channel&&!blocked&&!options.signal.aborted&&mv.size<3){
    try{
      const data=await channel(artist.id,{signal:options.signal,retries:0,timeout:8000});
      const clips=(data?.sections||[]).flatMap(s=>s.items||[]).concat(data?.videos||[]).filter(x=>x&&typeof x==="object").map(x=>({...x,channelName:artist.name,channelId:artist.id}));
      for(const x of rows(clips))if(!mv.has(x.id))mv.set(x.id,x);
      for(const x of rows(clips,true))if(!other.has(x.id))other.set(x.id,x);
    }catch{}
  }
  for(const x of recentMusicVideos.values())if(exact(x)&&!mv.has(x.id))mv.set(x.id,x);
  for(const x of mv.values())if(!secondary(x))recentMusicVideos.set(x.id,x);
  while(recentMusicVideos.size>120)recentMusicVideos.delete(recentMusicVideos.keys().next().value);
  const rankedRows=[...mv.values(),...[...other.values()].filter(x=>!mv.has(x.id))];
  const attribution=x=>{
    const artist=clean(x.title.split(/[「『(【\s]*[-–—／/「『(【]/)[0]);
    const publisher=clean(x.channel);
    const match=artist.length>=2&&(publisher===artist||publisher.startsWith(artist+"and")||publisher.startsWith(artist+"official"));
    return (match?6:0)+(/official\s*(?:music\s*video|mv|video)|公式MV/i.test(x.title)?4:0);
  };
  const rank=x=>attribution(x)+score(x)*10+(exact(x)?12:0)+(mv.has(x.id)?6:0)+(terms.includes(norm(x.channel))?3:0)-(secondary(x)?16:0);
  rankedRows.sort((a,b)=>rank(b)-rank(a));
  if(terms.length&&rankedRows.some(x=>score(x)>0))for(let i=rankedRows.length-1;i>=0;i--)if(!score(rankedRows[i]))rankedRows.splice(i,1);
  if(indexed.length||rankedRows.length){
    const merged=new Map(indexed.map(x=>[x.id,x]));
    for(const x of rankedRows)merged.set(x.id,x);
    return {rankedRows:[...merged.values()]};
  }
  if(last&&!error)return last;
  let list=history();
  if(!blocked&&!options.signal.aborted){
    try{list=list.concat(rows((await trends())?.music,true))}catch{}
  }
  const matches=list.filter(item=>terms.length&&score(item)===terms.length);
  if(!matches.length||options.signal.aborted)throw error||new Error("Search unavailable");
  return {items:matches,localFallback:true};
}
export function createKazuMusicView(h,search,loadTrends,StreamPlayer,fetchChannel,fetchVideo){
  const BgmView=createLinkBaseBgmView(h);
  return {name:"KazuMusic",props:{query:{type:String,default:""},videoId:{type:String,default:""},section:{type:String,default:""}},
    data(){const saved=loadAiPlaylist();return {rows:[],loading:false,requestWaiting:false,error:"",controller:null,avatarController:null,sequence:0,activeTrack:null,activeQueue:[],activeRoute:{},activeIsAi:false,bgmMounted:false,aiPrompt:saved.prompt,aiPlaylistRows:saved.rows,aiGenerating:false,aiProgress:"",aiError:"",aiWarning:""}},
    computed:{
      feedKey(){return JSON.stringify([this.query,this.section])},
      selected(){return this.videoId?(this.rows.find(row=>row.id===this.videoId)||(this.activeTrack?.id===this.videoId?this.activeTrack:null)):null},
      isResults(){return !!this.query||this.section==="history"||this.section==="ai"}
    },
    watch:{
      feedKey:{immediate:true,handler(){void this.loadMusic(this.query)}},
      selected(row){
        if(row){if(this.activeTrack?.id!==row.id)this.activateTrack(row);document.title=row.title+" - KazuMusic";}
        this.$nextTick(()=>{
          if(row)window.scrollTo({top:0,behavior:"instant"});
          const signal=this.avatarController?.signal;
          if(signal)musicAvatarSchedulers.get(signal)?.refresh(this.$el);
        });
      }
    },
    beforeUnmount(){this.sequence++;this.controller?.abort();this.avatarController?.abort()},
    methods:{
      async loadMusic(value){
        const query=String(value||"").trim(),seq=++this.sequence;
        this.controller?.abort();this.avatarController?.abort();const controller=new AbortController();this.controller=controller;this.localFallback=false;
        this.rows=[];this.loading=true;this.requestWaiting=false;this.error="";this.aiGenerating=false;this.aiProgress="";
        document.title=(this.section==="bgm"?"LINK BASE BGM - ":this.section==="ai"?"AIプレイリスト - ":query?query+" - ":"")+"KazuMusic";
        const current=()=>seq===this.sequence&&!controller.signal.aborted;
        try{
          if(this.section==="bgm"){this.bgmMounted=true;return;}
          if(this.section==="ai"){this.rows=this.aiPlaylistRows;return;}
          if(this.section==="history"){this.rows=musicHistoryRead().map(row=>{const thumbnailSources=musicThumbnailSources(row,row.id),avatarSources=musicAvatarSources(row);return {...row,thumbnailSources,avatarSources,thumbnail:thumbnailSources[0]||"",avatar:avatarSources[0]||""}});return}
          if(!query){
            try{const trend=await loadTrends();if(!current())return;this.rows=musicVideoRows(trend?.music)}catch(error){if(!current())return;kazuClearMusicCachesOnError(error)}
            if(this.rows.length)return;
          }
          if(query){this.rows=musicVideoRows(indexedMusic(query));if(this.rows.length)this.loading=false;}
          let token="",seenTokens=new Set();
          const requestQuery=query?query+" official music video":"人気 official music video";
          for(let page=0;page<3;page++){
            const data=await searchMusicWithFallback(search,loadTrends,musicHistoryRead,musicVideoRows,{query:token?"":requestQuery,token:token||null},{signal:controller.signal,onRequestState:phase=>{if(current())this.requestWaiting=phase==="cooldown"||phase==="retrying";}},query,fetchChannel);
            if(!current())return;this.localFallback=!!data.localFallback;
            const byId=new Map(this.rows.map(row=>[row.id,row]));
            for(const row of (data.rankedRows??musicVideoRows(data,!!query)))if(!byId.has(row.id))byId.set(row.id,row);
            this.rows=[...byId.values()];
            const next=String(data?.continuationToken||data?.nextToken||"");
            if(this.rows.length||!next||seenTokens.has(next))break;
            seenTokens.add(next);token=next;
          }
        }catch(error){if(current())this.error=kazuUserErrorMessage(error,this.query?"search":"music")}
        finally{if(seq===this.sequence){this.loading=false;this.requestWaiting=false;this.controller=null;if(this.section!=="bgm")this.scheduleMusicAvatars(seq);}}
      },
      scheduleMusicAvatars(seq){
        this.avatarController?.abort();
        if(!this.rows.length)return;
        const avatars=new AbortController();this.avatarController=avatars;
        const scheduler=createMusicAvatarScheduler(this.rows,fetchChannel,fetchVideo,avatars.signal);
        musicAvatarSchedulers.set(avatars.signal,scheduler);
        this.$nextTick(()=>{if(seq===this.sequence&&!avatars.signal.aborted)scheduler.refresh(this.$el)});
      },
      async createAiPlaylist(){
        if(this.aiGenerating||this.section!=="ai")return;
        let terms;
        try{terms=parseMusicPreferences(this.aiPrompt);}catch(error){kazuClearMusicCachesOnError(error);this.aiError=error.message;return;}
        this.controller?.abort();this.avatarController?.abort();
        const seq=++this.sequence,controller=new AbortController();this.controller=controller;
        this.aiGenerating=true;this.aiError="";this.aiWarning="";this.aiProgress="候補を検索しています…";
        const current=()=>seq===this.sequence&&!controller.signal.aborted&&this.section==="ai";
        try{
          const result=await generateMusicPlaylist(terms.join("\n"),{search,fetchVideo,signal:controller.signal,onProgress:message=>{if(current())this.aiProgress=message;}});
          if(!current())return;
          if(!result.rows.length){this.aiError="100万回以上再生されたミュージックビデオが見つかりませんでした。曲名や歌手名を変えてください。";return;}
          this.aiPrompt=terms.join("\n");this.aiPlaylistRows=result.rows;this.rows=this.aiPlaylistRows;
          const saved=saveAiPlaylist(this.aiPrompt,result.rows);
          this.aiWarning=[result.warning?"取得できた曲で作成しました。 "+result.warning:"",saved?"":"この端末に保存できませんでした。端末の保存容量やブラウザの設定を確認してください。"].filter(Boolean).join(" ");
        }catch(error){if(current())this.aiError=kazuUserErrorMessage(error,"ai")}
        finally{if(seq===this.sequence){this.aiGenerating=false;this.aiProgress="";this.controller=null;if(this.section==="ai")this.scheduleMusicAvatars(seq);}}
      },
      cancelAiPlaylist(){
        if(!this.aiGenerating)return;
        this.controller?.abort();this.controller=null;this.aiGenerating=false;this.aiProgress="";this.sequence++;
        this.scheduleMusicAvatars(this.sequence);
      },
      activateTrack(row){
        if(!row)return;
        const bgm=this.$refs?.bgm?.$refs?.audio;if(bgm&&!bgm.paused)bgm.pause();
        this.activeTrack=row;this.activeQueue=this.rows.slice();this.activeIsAi=this.section==="ai";
        this.activeRoute={...(this.$route?.query||{})};delete this.activeRoute.v;
        musicHistoryAdd(row);
      },
      startBgm(){this.stopMusic(true);},
      stopMusic(close=false){this.activeTrack=null;this.activeQueue=[];this.activeIsAi=false;if(close&&this.videoId)this.closePlayer();},
      openCurrentTrack(){if(this.activeTrack)this.$router.push({name:"Music",query:{...this.activeRoute,v:this.activeTrack.id}});},
      moveAiTrack(delta,from=this.activeTrack?.id){
        if(!this.activeIsAi||this.activeTrack?.id!==from)return;
        const index=this.activeQueue.findIndex(row=>row.id===from);
        if(index<0)return;
        const next=this.activeQueue[index+delta];if(!next)return;
        const expanded=this.videoId===from;
        this.activeTrack=next;musicHistoryAdd(next);
        if(expanded)this.$router.replace({name:"Music",query:{...this.activeRoute,v:next.id}});
      },
      onAvatarError(row,event){
        const current=event?.currentTarget?.getAttribute("src")||event?.target?.getAttribute("src");
        if(row.avatar!==current)return;
        if(!failMusicAvatar(row,current))return;
        kazuReportError({code:"NETWORK_ERROR"},{operation:"channel",page:"other"});
        const controller=this.avatarController;
        if(controller&&!controller.signal.aborted)musicAvatarSchedulers.get(controller.signal)?.enqueue(row);
      },
      closeMobileMenu(){try{if(window.innerWidth<=789)window.dispatchEvent(new Event("kazu-music-close-menu"))}catch{}},
      focusSearch(){this.closeMobileMenu();this.$nextTick(()=>{document.querySelector(".kazu-music-header .search-input")?.focus()})},
      navigate(query="",section=""){
        this.closeMobileMenu();const next={};if(query)next.q=query;if(section)next.section=section;
        this.$router.push({name:"Music",query:next});
        window.scrollTo({top:0,behavior:"instant"});
      },
      select(row){
        if(!this.rows.some(item=>item.id===row.id)){if(this.activeIsAi&&this.activeQueue.some(item=>item.id===row.id))this.moveAiTrack(this.activeQueue.findIndex(item=>item.id===row.id)-this.activeQueue.findIndex(item=>item.id===this.activeTrack?.id));return;}
        if(this.activeTrack?.id!==row.id)this.activateTrack(row);
        this.closeMobileMenu();
        const next={...this.$route.query,v:row.id};
        this.$router.push({name:"Music",query:next});
      },
      closePlayer(){const next={...this.$route.query};delete next.v;this.$router.push({name:"Music",query:next})}
    },
    render(){
      const avatar=row=>h("span",{class:"kazu-music-avatar","data-kazu-avatar-id":row.id,"aria-hidden":"true"},row.avatar?h("img",{key:row.avatar,src:row.avatar,alt:"",loading:row.id===this.videoId?"eager":"lazy",decoding:"async",onError:event=>this.onAvatarError(row,event)}):h("span",{style:"color:var(--text-primary,#fff);font-weight:600;line-height:1"},Array.from(row.channel||"♫")[0]));
      const thumbnail=row=>h("div",{class:"kazu-music-thumb"},[
        row.thumbnail?h("img",{key:row.thumbnail,src:row.thumbnail,alt:"",loading:"lazy",decoding:"async",referrerpolicy:"no-referrer",onError:event=>advanceMusicImage(row,"thumbnail",event.target.getAttribute("src")),onLoad:event=>{const image=event.target,src=image.getAttribute("src");if(/^https:\/\/i\.ytimg\.com\/vi_webp\//i.test(src||"")&&image.naturalWidth>0&&image.naturalWidth<320)advanceMusicImage(row,"thumbnail",src)}}):h("span",{class:"kazu-music-placeholder"},"♫"),
        row.duration?h("span",{class:"kazu-music-duration"},row.duration):null]);
      const card=row=>h("button",{type:"button",key:row.id,class:"kazu-music-card",onClick:()=>this.select(row),"aria-label":row.title},[
        thumbnail(row),h("div",{class:"kazu-music-detail"},[avatar(row),h("div",{class:"kazu-music-meta"},[
          h("div",{class:"kazu-music-card-title"},row.title),h("div",{class:"kazu-music-byline"},row.channel),
          row.stats?h("div",{class:"kazu-music-stats"},row.stats):null])])]);
      const nav=(name,label,active,go)=>h("button",{type:"button",class:{active},onClick:go,"aria-current":active?"page":undefined},[musicNavIcon(h,name),h("span",null,label)]);
      const chip=(q,label)=>h("button",{type:"button",key:q,class:{active:this.query===q&&!this.section},"aria-pressed":this.query===q&&!this.section,onClick:()=>this.navigate(q)},label);
      const selected=this.selected,playing=this.activeTrack||selected,queue=this.activeQueue?.length?this.activeQueue:this.rows,aiPlaying=this.activeIsAi||(!this.activeTrack&&this.section==="ai");
      const navPanel=h("nav",{class:"kazu-music-nav","aria-label":"ナビゲーション"},[
        nav("home","ホーム",!this.query&&!this.section,()=>this.navigate()),nav("popular","人気",this.query==="人気",()=>this.navigate("人気")),
        h("hr"),h("div",{class:"kazu-music-nav-label"},"探索"),
        nav("music","J-POP",this.query==="J-POP",()=>this.navigate("J-POP")),nav("music","K-POP",this.query==="K-POP",()=>this.navigate("K-POP")),
        nav("music","洋楽",this.query==="洋楽",()=>this.navigate("洋楽")),h("hr"),
        nav("sparkles","AIプレイリスト",this.section==="ai",()=>this.navigate("","ai")),
        nav("music","LINK BASE BGM",this.section==="bgm",()=>this.navigate("","bgm")),
        nav("history","履歴",this.section==="history",()=>this.navigate("","history"))]);
      const mobileNav=h("nav",{class:"kazu-music-mobile-nav","aria-label":"モバイルナビゲーション"},[
        nav("home","ホーム",!this.query&&!this.section&&!selected,()=>this.navigate()),
        nav("popular","人気",this.query==="人気"&&!selected,()=>this.navigate("人気")),
        nav("sparkles","AIリスト",this.section==="ai",()=>this.navigate("","ai")),
        nav("music","BGM",this.section==="bgm",()=>this.navigate("","bgm")),
        nav("history","履歴",this.section==="history"&&!selected,()=>this.navigate("","history"))]);
      const listClass=this.isResults?"kazu-music-results":"kazu-music-grid";
      const skeleton=h("div",{class:listClass,"aria-busy":"true","aria-label":"読み込み中"},Array.from({length:6},(_,i)=>h("div",{key:i,class:"kazu-music-skeleton"},[h("div",{class:"kazu-music-thumb"}),h("span",{class:"kazu-music-line"}),h("span",{class:"kazu-music-line short"})])));
      const status=this.loading?(this.requestWaiting?h("div",{class:"kazu-music-status",role:"status","aria-live":"polite"},[h("p",null,"通信の回復を待っています。回復後に自動で読み込みます。"),skeleton]):skeleton):this.error?h("div",{class:"kazu-music-status",role:"alert"},[h("p",null,this.error),h("button",{type:"button",onClick:()=>this.loadMusic(this.query)},"再試行")]):!this.rows.length?h("p",{class:"kazu-music-status"},this.section==="history"?"再生履歴はまだありません。":"ミュージックビデオが見つかりませんでした。"):h("div",{class:listClass},this.rows.map(card));
      const browse=h("div",{class:"kazu-music-feed"},[
        h("nav",{class:"kazu-music-chips","aria-label":"カテゴリ"},[chip("","すべて"),h("button",{type:"button",class:{active:this.section==="bgm"},onClick:()=>this.navigate("","bgm"),"aria-pressed":this.section==="bgm"},"LINK BASE BGM"),h("button",{type:"button",onClick:()=>this.navigate("","ai")},"✦ AIプレイリスト"),...musicSections.slice(1).map(([q,label])=>chip(q,label))]),
        this.section==="history"?h("h2",{style:"font-size:20px;margin:12px 0"},"再生履歴"):this.query?h("h2",{class:"kazu-mobile-page-title"},this.query==="人気"?"人気の曲":this.query+" の検索結果"):null,this.localFallback?h("p",null,"検索サービスに接続できないため、再生履歴と人気曲から表示しています。"):null,status,h("small",{class:"kazu-music-release"},"KazuMusic v2.2.108")]);
      const aiPage=h("div",{class:"kazu-music-feed"},[
        h("section",{class:"kazu-ai-playlist"},[
          h("h1",null,"✦ AIプレイリスト"),
          h("p",null,"好きな曲名・歌手名を最大8件入力すると、好みに合う曲と関連する100万回以上再生されたミュージックビデオを最大20曲選びます。"),
          h("form",{onSubmit:event=>{event.preventDefault();void this.createAiPlaylist();}},[
            h("textarea",{value:this.aiPrompt,rows:4,maxlength:1000,disabled:this.aiGenerating,"aria-label":"好きな曲名や歌手名",placeholder:"例：Mrs. GREEN APPLE\nYOASOBI\n水平線\n米津玄師",onInput:event=>{this.aiPrompt=event.target.value;this.aiError="";}}),
            h("div",{class:"kazu-ai-actions",style:"margin-top:8px"},[
              h("button",{type:"submit",class:"kazu-ai-primary",disabled:this.aiGenerating||!String(this.aiPrompt||"").trim()},this.aiGenerating?"作成中…":"プレイリストを作成"),
              this.aiGenerating?h("button",{type:"button",onClick:this.cancelAiPlaylist},"中止"):null
            ])
          ]),
          this.aiProgress?h("p",{role:"status","aria-live":"polite"},this.aiProgress):null,
          this.aiError?h("p",{role:"alert",class:"kazu-ai-warning"},this.aiError):null,
          this.aiWarning?h("p",{role:"status",class:"kazu-ai-warning"},this.aiWarning):null,
          h("p",{style:"font-size:12px"},"改行・カンマで区切れます。既存の検索・関連動画情報を使った自動選曲です。")
        ]),
        this.rows.length?h("div",null,[
          h("div",{class:"kazu-ai-queue-heading"},[h("h2",null,this.rows.length+"曲のプレイリスト"),h("div",{class:"kazu-ai-actions"},[h("button",{type:"button",class:"kazu-ai-primary",disabled:this.aiGenerating,onClick:()=>this.select(this.rows[0])},"▶ 先頭から再生")])]),
          h("div",{class:"kazu-music-results"},this.rows.map(card))
        ]):null
      ]);
      const watch=playing?h("div",{key:"persistent-music-player",class:["kazu-music-feed",{"kazu-music-docked":!selected}]},[h("div",{class:"kazu-music-watch"},[
        h("section",{class:"kazu-music-watch-primary"},[
          h("div",{class:"kazu-music-watch-player"},[h(StreamPlayer,{key:playing.id,videoId:playing.id,videoTitle:playing.title,videoArtist:playing.channel,videoThumbnail:playing.thumbnail,onEnded:()=>{if(aiPlaying&&loadAutoplay())this.moveAiTrack(1,playing.id)}})]),
          selected?h("h1",{class:"kazu-music-watch-title"},playing.title):null,
          aiPlaying?h("div",{class:"kazu-ai-actions",style:"margin:8px 0"},[h("span",null,(queue.findIndex(row=>row.id===playing.id)+1)+" / "+queue.length+"曲"),h("button",{type:"button",disabled:queue[0]?.id===playing.id,onClick:()=>this.moveAiTrack(-1,playing.id)},"前の曲"),h("button",{type:"button",disabled:queue[queue.length-1]?.id===playing.id,onClick:()=>this.moveAiTrack(1,playing.id)},"次の曲")]):null,
          selected?h("div",{class:"kazu-music-watch-info"},[avatar(playing),h("strong",{title:playing.channel},playing.channel),playing.stats?h("span",{class:"kazu-music-stats"},playing.stats):null,h("button",{type:"button",class:"kazu-music-back",onClick:this.closePlayer},"一覧に戻る")]):h("div",{class:"kazu-music-mini-controls"},[h("strong",null,playing.title),h("button",{type:"button",class:"kazu-music-back",onClick:this.openCurrentTrack},"再生画面"),h("button",{type:"button",class:"kazu-music-back",onClick:()=>this.stopMusic()},"終了")])
        ]),
        selected?h("aside",{class:"kazu-music-upnext","aria-label":"次のミュージックビデオ"},[h("h2",null,aiPlaying?"プレイリスト（次の曲）":"次の動画"),...(aiPlaying?queue.slice(queue.findIndex(row=>row.id===playing.id)+1):this.rows.filter(row=>row.id!==playing.id)).map(card)]):null])]):null;
      const bgm=this.bgmMounted||this.section==="bgm"?h("div",{key:"persistent-bgm",class:["kazu-music-feed",{"kazu-bgm-offscreen":this.section!=="bgm"}]},[h(BgmView,{ref:"bgm",onStartPlayback:this.startBgm})]):null;
      return h("section",{class:["kazu-music-view",{"is-watching":!!selected,"has-docked-player":!!playing&&!selected}]},[h("style",null,KAZU_MUSIC_LAYOUT_CSS+KAZU_AI_PLAYLIST_CSS+KAZU_MUSIC_PERSISTENT_CSS+KAZU_MUSIC_SETTINGS_CSS+KAZU_MUSIC_PHONE_CSS+KAZU_MUSIC_NARROW_CSS),navPanel,h("button",{type:"button",class:"kazu-music-overlay","aria-label":"メニューを閉じる",onClick:this.closeMobileMenu}),watch,bgm,!selected&&this.section!=="bgm"?(this.section==="ai"?aiPage:browse):null,mobileNav]);
    }};
}
