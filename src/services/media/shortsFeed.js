// Parse explicit counts, not arbitrary numbers in titles or dates.
export function shortViewCount(value,depth=0) {
  if(depth>5)return 0;
  if(typeof value==="number")return Number.isFinite(value)&&value>=0?Math.floor(value):0;
  if(Array.isArray(value))return shortViewCount(value.map(part=>typeof part==="string"?part:part?.text||"").join(""),depth+1);
  if(value&&typeof value==="object"){
    for(const key of ["raw","count","full","short","value","text","simpleText","runs","label"]){
      const count=shortViewCount(value[key],depth+1);if(count>0)return count;
    }
    return 0;
  }
  let text=String(value??"").normalize("NFKC").trim().replace(/[,，\s]/g,"");
  text=text.replace(/^(?:視聴回数|再生回数|views?|viewcount)[:：]?/i,"").replace(/(?:回視聴|回再生|回|views?|視聴回数|再生回数|視聴|再生)$/i,"");
  const direct=text.match(/^(\d+(?:\.\d+)?)(億|万|千|[kmb])?$/i);
  const scales={"億":1e8,"万":1e4,"千":1e3,k:1e3,m:1e6,b:1e9};
  if(direct)return Math.floor(Number(direct[1])*(scales[(direct[2]||"").toLowerCase()]||1));
  const compound=text.match(/^(?:(\d+)億)?(?:(\d+)万)?(?:(\d+)千)?(\d+)?$/);
  if(compound&&text&&/[億万千]/.test(text))return Number(compound[1]||0)*1e8+Number(compound[2]||0)*1e4+Number(compound[3]||0)*1e3+Number(compound[4]||0);
  return 0;
}
function shortsText(value){
  if(typeof value==="string")return value;
  if(Array.isArray(value))return value.map(shortsText).join("");
  return value?.simpleText||value?.text||value?.label||shortsText(value?.runs||"");
}
export function readShortsViews(item){
  if(!item||typeof item!=="object")return 0;
  for(const key of ["viewCounts","viewCount","views","viewCountText","shortViewCountText","view_count","viewsCount","view_count_text","statistics"]){
    const count=shortViewCount(key==="statistics"?item.statistics?.viewCount:item[key]);if(count>0)return count;
  }
  const rows=[item.metadataRows,item.metadata,item.secondaryText,item.overlayMetadata?.secondaryText,item.accessibilityText,item.accessibility?.label];
  function fromMetadata(value,depth=0){
    if(depth>5)return 0;
    if(Array.isArray(value)){for(const part of value){const count=fromMetadata(part,depth+1);if(count)return count}}
    const text=shortsText(value);
    // Metadata may contain dates, likes or other numbers. Require a view label.
    if(typeof text==="string"&&/(?:視聴|再生|\bviews?\b)/i.test(text)){
      const parts=text.split(/[·•｜|、\n]/);
      for(const part of parts){if(/(?:視聴|再生|\bviews?\b)/i.test(part)){const count=shortViewCount(part);if(count)return count}}
    }
    return 0;
  }
  for(const row of rows){const count=fromMetadata(row);if(count)return count}
  return 0;
}
function shortsIdFromUrl(value){
  if(typeof value!=="string")return "";
  const match=value.match(/^(?:https?:\/\/(?:(?:www|m)\.)?youtube\.com)?\/shorts\/([A-Za-z0-9_-]{11})(?:[/?#]|$)/i);
  return match?.[1]||"";
}
function shortKind(value){
  return ["short","shorts","shortvideo","shortshelf","shortsshelf","reel","reelitem","shortslockupviewmodel"].includes(String(value||"").toLowerCase().replace(/[\s_-]/g,""));
}
export function rankShorts(items,seen=new Set(),minimumViews=0){
  const minimum=Number.isFinite(Number(minimumViews))?Math.max(0,Number(minimumViews)):0;
  const candidates=new Map();
  function collect(item,inherited=false,depth=0){
    if(!item||typeof item!=="object"||depth>7)return;
    if(Array.isArray(item)){for(const child of item)collect(child,inherited,depth+1);return}
    const type=String(item.type||"").toLowerCase();
    const urlId=[item.url,item.videoUrl,item.href,item.navigationEndpoint?.commandMetadata?.webCommandMetadata?.url].map(shortsIdFromUrl).find(Boolean)||"";
    const reelId=item.navigationEndpoint?.reelWatchEndpoint?.videoId||item.reelWatchEndpoint?.videoId;
    const explicit=inherited||shortKind(type)||shortKind(item.contentType)||shortKind(item.videoType)||item.isShort===true||item.isShorts===true||Boolean(urlId||reelId);
    const id=String(item.videoId||reelId||urlId||item.id||"");
    if(explicit&&!["channel","playlist","post","live"].includes(type)&&/^[A-Za-z0-9_-]{11}$/.test(id)&&!seen.has(id)&&!item.isLive&&!item.isUpcoming&&!["live","upcoming"].includes(item.streamStatus)){
      const views=readShortsViews(item);
      const record={id,title:shortsText(item.title)||"ショート",channel:shortsText(item.channelName||item.author?.name||item.author||item.channel),views,searchText:[shortsText(item.description),shortsText(item.descriptionSnippet),shortsText(item.tags),shortsText(item.keywords),shortsText(item.overlayMetadata?.primaryText)].filter(Boolean).join(" ")};
      if(views>=minimum&&(!candidates.has(id)||candidates.get(id).views<views))candidates.set(id,record);
    }
    for(const key of ["items","contents","sections","results","videos"])if(Array.isArray(item[key]))collect(item[key],explicit,depth+1);
    if(Array.isArray(item.shorts))collect(item.shorts,true,depth+1);
    for(const key of ["reelItemRenderer","shortsLockupViewModel"])if(item[key]&&typeof item[key]==="object")collect(item[key],true,depth+1);
  }
  collect(items);
  return [...candidates.values()].sort((a,b)=>b.views-a.views);
}
export function advanceShortCursor(cursor,continuationToken,usedTokens,queryCount){
  const next=typeof continuationToken==="string"?continuationToken.trim():"";
  const key=cursor.queryIndex+":"+next;
  if(next&&!usedTokens.has(key)){usedTokens.add(key);return {queryIndex:cursor.queryIndex,token:next}}
  return {queryIndex:Math.min(queryCount,cursor.queryIndex+1),token:""};
}
// Visit each query before spending another request on any one query.
export function nextShortsSearch(positions,start=0){
  for(let offset=0;offset<positions.length;offset++){
    const index=(start+offset)%positions.length;
    if(!positions[index].done)return index;
  }
  return -1;
}
export function updateShortsSearch(positions,index,token,usedTokens){
  const next=typeof token==="string"?token.trim():"",key=index+":"+next;
  if(next&&!usedTokens.has(key)){usedTokens.add(key);positions[index]={token:next,done:false}}
  else positions[index]={token:"",done:true};
}
// Confirm missing counts through the normal video metadata API. Never assume
// an unknown count passes a positive minimum or lower the user's threshold.
export async function qualifyShorts(candidates,minimum,readVideo,cache,budget,signal){
  if(!(minimum>0))return candidates;
  const accepted=candidates.filter(item=>item.views>=minimum);
  if(accepted.length||typeof readVideo!=="function")return accepted;
  for(const item of candidates){
    if(signal?.aborted)break;
    if(item.views>0)continue;
    let count=cache.get(item.id);
    if(count===undefined){
      if(budget.remaining<=0)continue;
      budget.remaining--;
      try{
        const detail=await readVideo(item.id,{signal,retries:0,timeout:10000});
        if(signal?.aborted)break;
        count=readShortsViews(detail?.video)||readShortsViews(detail);
        cache.set(item.id,count);
      }catch(error){if(signal?.aborted)break;if(error?.status===429)throw error;continue}
    }
    if(count>=minimum)accepted.push({...item,views:count});
    if(accepted.length>=3)break;
  }
  return accepted.sort((a,b)=>b.views-a.views);
}


export function normalizeShortsKeyword(value){
  return String(value??"").normalize("NFKC").trim().replace(/\s+/g," ").slice(0,120);
}
export function shortsQueriesFor(keyword){
  const text=normalizeShortsKeyword(keyword);
  return text?[text+" #shorts",text+" ショート",text]:["人気 ショート #shorts","急上昇 ショート #shorts","#shorts","面白い ショート"];
}
export function matchesShortsKeyword(item,keyword){
  const terms=normalizeShortsKeyword(keyword).toLowerCase().split(/\s+/).filter(Boolean);
  if(!terms.length)return true;
  const haystack=[item.title,item.channel,item.searchText].filter(Boolean).join(" ").normalize("NFKC").toLowerCase();
  return terms.every(term=>haystack.includes(term));
}
