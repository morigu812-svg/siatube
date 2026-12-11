// Normalize only embedded raster images, never fetch or rewrite remote URLs.
const KAZU_B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const KAZU_IMAGE_LIMIT = 16 * 1024 * 1024;

function kazuRasterMime(data) {
  const bytes = [];
  let bits = 0, value = 0;
  for (const ch of data.slice(0, 48)) {
    const digit = KAZU_B64.indexOf(ch);
    if (digit < 0) break;
    value = (value << 6) | digit;
    bits += 6;
    if (bits >= 8) { bits -= 8; bytes.push((value >> bits) & 255); }
  }
  const starts = (...signature) => signature.every((b, i) => bytes[i] === b);
  const ascii = (offset, count) => String.fromCharCode(...bytes.slice(offset, offset + count));
  if (starts(255, 216, 255)) return "image/jpeg";
  if (starts(137, 80, 78, 71, 13, 10, 26, 10)) return "image/png";
  if (ascii(0, 6) === "GIF87a" || ascii(0, 6) === "GIF89a") return "image/gif";
  if (ascii(0, 4) === "RIFF" && ascii(8, 4) === "WEBP") return "image/webp";
  if (ascii(0, 2) === "BM") return "image/bmp";
  if (starts(0, 0, 1, 0)) return "image/x-icon";
  if (starts(73, 73, 42, 0) || starts(77, 77, 0, 42)) return "image/tiff";
  if (ascii(4, 4) === "ftyp") {
    const brands = [ascii(8, 4)];
    for (let i = 16; i + 4 <= bytes.length; i += 4) brands.push(ascii(i, 4));
    if (brands.some(b => b === "avif" || b === "avis")) return "image/avif";
    if (brands.some(b => /^(heic|heix|hevc|hevx)$/.test(b))) return "image/heic";
  }
  return "";
}

function kazuEmbeddedRaster(value) {
  if (typeof value !== "string" || value.length > KAZU_IMAGE_LIMIT) return null;
  const source = value.trim();
  if (!source || /^(?:https?:|blob:|\/\/)/i.test(source)) return null;
  let body = source;
  if (/^data:/i.test(source)) {
    const comma = source.indexOf(",");
    if (comma < 0 || !/;base64\s*$/i.test(source.slice(0, comma))) return null;
    body = source.slice(comma + 1);
    if (body.includes("%")) { try { body = decodeURIComponent(body); } catch { return null; } }
  }
  body = body.replace(/\s/g, "").replace(/-/g, "+").replace(/_/g, "/");
  if (body.length < 8 || !/^[A-Za-z0-9+/]+={0,2}$/.test(body)) return null;
  const unpadded = body.replace(/=+$/, "");
  if (unpadded.length % 4 === 1) return null;
  const data = unpadded + "=".repeat((4 - unpadded.length % 4) % 4);
  const mime = kazuRasterMime(data);
  return mime ? { mime, source: "data:" + mime + ";base64," + data } : null;
}

// Cache only bounded, successfully validated raster data. Remote URLs are
// returned unchanged; the total retained source + normalized text is capped.
const kazuRasterCache=new Map();
let kazuRasterCacheSize=0;
export function clearKazuRasterCache(){kazuRasterCache.clear();kazuRasterCacheSize=0;}
const KAZU_RASTER_CACHE_LIMIT=2*1024*1024;
export function normalizeKazuEmbeddedRaster(value) {
  if(typeof value!=="string"||value.length>KAZU_IMAGE_LIMIT||/^(?:https?:|blob:|\/\/)/i.test(value))return "";
  const hit=kazuRasterCache.get(value);
  if(hit!==undefined){kazuRasterCache.delete(value);kazuRasterCache.set(value,hit);return hit;}
  const result=kazuEmbeddedRaster(value)?.source||"";
  if(!result)return "";
  const size=value.length+result.length;
  if(size<=KAZU_RASTER_CACHE_LIMIT/2){
    while(kazuRasterCache.size>=128||kazuRasterCacheSize+size>KAZU_RASTER_CACHE_LIMIT){
      const key=kazuRasterCache.keys().next().value;
      kazuRasterCacheSize-=key.length+kazuRasterCache.get(key).length;
      kazuRasterCache.delete(key);
    }
    kazuRasterCache.set(value,result);kazuRasterCacheSize+=size;
  }
  return result;
}

export function normalizeKazuImageSource(value) {
  return normalizeKazuEmbeddedRaster(value) || value;
}

// Keep the existing image event hooks compatible without re-encoding or
// resizing the original image. MIME normalization alone preserves its bytes.
export function onKazuThumbnailLoad() {
  return false;
}

export function restoreKazuThumbnail() {
  return false;
}
