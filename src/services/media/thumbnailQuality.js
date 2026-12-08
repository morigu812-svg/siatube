// Choose the best image already supplied by the API or public feed.
// This module does not discover proxies or request other image hosts.
const WIDTHS = {
  maxres:1280,maxresdefault:1280,hd:1280,high:480,hqdefault:480,
  standard:640,sddefault:640,medium:320,mqdefault:320,default:120,low:120,
};
const BASE64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function decodePrefix(source, limit) {
  const comma=source.indexOf(",");
  const data=source.slice(comma+1,comma+1+Math.ceil(limit/3)*4).replace(/\s/g,"");
  if(data.length<12) return null;
  const bytes=new Uint8Array(Math.min(limit,Math.floor(data.length*3/4)));
  let buffer=0,bits=0,offset=0;
  for(let i=0;i<data.length&&offset<bytes.length;i++){
    if(data[i]==="=")break;
    const value=BASE64.indexOf(data[i]);
    if(value<0)return null;
    buffer=(buffer<<6)|value;bits+=6;
    if(bits>=8){bits-=8;bytes[offset++]=(buffer>>bits)&255;}
  }
  return bytes.subarray(0,offset);
}

function dimensions(b) {
  if(!b||b.length<10)return null;
  const be16=i=>(b[i]<<8)|b[i+1],le16=i=>b[i]|(b[i+1]<<8);
  const le24=i=>b[i]|(b[i+1]<<8)|(b[i+2]<<16);
  const be32=i=>((b[i]*256+b[i+1])*256+b[i+2])*256+b[i+3];
  const ascii=(i,n)=>String.fromCharCode(...b.subarray(i,i+n));
  const size=(width,height)=>width>0&&height>0&&width<=32768&&height<=32768?{width,height}:null;
  if(b[0]===137&&ascii(1,3)==="PNG"&&b.length>=24)return size(be32(16),be32(20));
  if(ascii(0,3)==="GIF")return size(le16(6),le16(8));
  if(ascii(0,4)==="RIFF"&&ascii(8,4)==="WEBP"&&b.length>=30){
    const chunk=ascii(12,4);
    if(chunk==="VP8X")return size(1+le24(24),1+le24(27));
    if(chunk==="VP8L"&&b[20]===47)return size(1+(b[21]|((b[22]&63)<<8)),1+((b[22]>>6)|(b[23]<<2)|((b[24]&15)<<10)));
    if(chunk==="VP8 "&&b[23]===157&&b[24]===1&&b[25]===42)return size(le16(26)&16383,le16(28)&16383);
  }
  if(b[0]!==255||b[1]!==216)return null;
  let i=2;
  while(i+4<=b.length){
    if(b[i++]!==255)break;
    while(i<b.length&&b[i]===255)i++;
    const marker=b[i++];
    if(marker===218||marker===217)break;
    if(marker===1||(marker>=208&&marker<=215))continue;
    if(i+2>b.length)break;
    const length=be16(i);
    if(length<2||i+length>b.length)break;
    if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker)&&length>=7)
      return size(be16(i+5),be16(i+3));
    i+=length;
  }
  return null;
}

export function readEmbeddedThumbnailDimensions(source) {
  if(typeof source!=="string"||!/^data:image\/[^;,]+;base64,/i.test(source))return null;
  const small=decodePrefix(source,1024);
  return dimensions(small)||(small?.[0]===255&&small[1]===216&&small.length===1024
    ? dimensions(decodePrefix(source,65536)):null);
}

function qualitySource(value) {
  if(typeof value!=="string"||!value.trim())return "";
  const source=value.trim();
  if(/^https?:\/\//i.test(source))return source;
  if(source.startsWith("//"))return "https:"+source;
  const embedded=/^data:image\/[^;,]+;base64,/i.test(source);
  const comma=embedded?source.indexOf(","):-1;
  const prefix=source.slice(comma+1,comma+13);
  let mime="";
  if(prefix.startsWith("/9j/"))mime="image/jpeg";
  else if(prefix.startsWith("iVBORw0KGgo"))mime="image/png";
  else if(prefix.startsWith("UklGR"))mime="image/webp";
  else if(prefix.startsWith("R0lGOD"))mime="image/gif";
  if(!mime)return embedded?source:"";
  const header="data:"+mime+";base64,";
  if(source.startsWith(header))return source;
  return header+source.slice(comma+1).replace(/\s/g,"");
}

// Cache resolution only for the lifetime of its original entry object.
const measuredEntries=new WeakMap();
function candidateDimensions(entry,url) {
  if(!url.startsWith("data:image/"))return null;
  const previous=measuredEntries.get(entry);
  if(previous?.url===url)return previous.size;
  const size=readEmbeddedThumbnailDimensions(url);
  measuredEntries.set(entry,{url,size});
  return size;
}

export function rankThumbnailEntries(item,fallback="") {
  const entries=new Map();
  const measuredByUrl=new Map();
  const visit=(value,label="",depth=0)=>{
    if(!value||depth>4)return;
    if(Array.isArray(value)){for(const entry of value)visit(entry,label,depth+1);return;}
    if(typeof value==="object"&&!("url" in value)&&!("src" in value)){
      for(const [key,entry] of Object.entries(value))visit(entry,key,depth+1);
      return;
    }
    const entry=typeof value==="string"?{url:value}:value;
    if(!entry||typeof entry!=="object")return;
    const url=qualitySource(entry.url||entry.src);
    if(!url)return;
    const embedded=url.startsWith("data:image/");
    let measured = null;
    if (embedded) {
      if (!measuredByUrl.has(url)) measuredByUrl.set(url, candidateDimensions(entry,url));
      measured = measuredByUrl.get(url);
    }
    const knownUrlWidth=embedded?0:(WIDTHS[url.match(/\/(maxresdefault|sddefault|hqdefault|mqdefault|default)\.(?:jpg|jpeg|webp)(?:[?#]|$)/i)?.[1]?.toLowerCase()]||0);
    const width=measured?.width||(Number(entry.width)>0?Number(entry.width):0)||knownUrlWidth||WIDTHS[label.toLowerCase()]||0;
    const height=measured?.height||(Number(entry.height)>0?Number(entry.height):0)||0;
    const candidate={...entry,url,width,height};
    const previous=entries.get(url);
    if(!previous || (previous.fallback && !candidate.fallback) || (Boolean(previous.fallback)===Boolean(candidate.fallback) && (width>previous.width||(width===previous.width&&height>previous.height)))) entries.set(url,candidate);
  };
  visit(item?.thumbnails);visit(item?.thumbnail);visit(item?.thumbnailUrl);visit(item?.base64imge);
  const ranked=[...entries.values()].sort((a,b)=>Number(Boolean(a.fallback))-Number(Boolean(b.fallback))||b.width-a.width||b.height-a.height||Number(b.url.startsWith("data:image/"))-Number(a.url.startsWith("data:image/")));
  const backup=qualitySource(fallback);
  if(backup&&!entries.has(backup))ranked.push({url:backup,width:0,height:0,fallback:true});
  return ranked;
}

export function bestThumbnail(item,fallback=""){
  return rankThumbnailEntries(item,fallback)[0]?.url||"";
}

export function nextThumbnailSource(current,candidates){
  const index=candidates.indexOf(qualitySource(current));
  return index>=0?candidates[index+1]||"":"";
}

export function thumbnailPresentation(item) {
  const thumbnailSources = rankThumbnailEntries(item).map(entry => entry.url);
  return { base64imge: thumbnailSources[0] || "", thumbnailSources };
}

// Search adapters have already ranked these candidates. Reuse their order without
// decoding image headers again on every Vue render.
export function thumbnailCandidateSources(item, fallback = "") {
  const prepared = item?.thumbnails?.candidates;
  if (!Array.isArray(prepared)) return rankThumbnailEntries(item, fallback).map(entry => entry.url);
  const sources = [];
  const seen = new Set();
  for (const entry of prepared) {
    const url = qualitySource(entry?.url);
    if (url && !seen.has(url)) { seen.add(url); sources.push(url); }
  }
  const backup = qualitySource(fallback);
  if (backup && !seen.has(backup)) sources.push(backup);
  return sources;
}
