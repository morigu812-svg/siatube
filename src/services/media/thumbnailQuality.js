import { normalizeKazuEmbeddedRaster, normalizeKazuImageSource } from "./thumbnailDisplay.js";

// Inspect image headers without resizing, decoding pixels or changing the bytes.
export function kazuThumbnailWidth(entry) {
  const source = entry?.url || "";
  const declared = Number(entry?.width) || 0;
  const match = /^data:image\/(jpeg|png|webp);base64,/i.exec(source);
  if (!match) return declared;
  try {
    // Read only the bytes needed by the image header, not 49 KB of
    // decoded pixels/metadata for every search item.
    const encoded = source.slice(match[0].length, match[0].length + 65536);
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    const length = Math.floor(encoded.replace(/=+$/,"").length * 3 / 4);
    const byte = i => {
      if (i < 0 || i >= length) return 0;
      const p = Math.floor(i / 3) * 4, offset = i % 3;
      const a = alphabet.indexOf(encoded[p+offset]);
      const b = alphabet.indexOf(encoded[p+offset+1]);
      if (a < 0 || b < 0) return 0;
      return offset === 0 ? (a << 2 | b >> 4) & 255 :
        offset === 1 ? (a << 4 | b >> 2) & 255 : (a << 6 | b) & 255;
    };
    const be16 = i => byte(i) * 256 + byte(i+1);
    const be32 = i => be16(i) * 65536 + be16(i+2);
    if (match[1].toLowerCase() === "png" && length >= 24) return be32(16) || declared;
    if (match[1].toLowerCase() === "jpeg" && byte(0) === 255 && byte(1) === 216) {
      let p = 2;
      while (p + 4 < length) {
        if (byte(p++) !== 255) break;
        while (byte(p) === 255) p++;
        const marker = byte(p++);
        if (marker === 218 || marker === 217) break;
        if (marker === 1 || (marker >= 208 && marker <= 216)) continue;
        const segmentLength = be16(p);
        if (segmentLength < 2 || p + segmentLength > length) break;
        if (marker >= 192 && marker <= 207 && ![196,200,204].includes(marker) && segmentLength >= 7) {
          return be16(p+5) || declared;
        }
        p += segmentLength;
      }
    }
    if (match[1].toLowerCase() === "webp" && length >= 30) {
      const kind = String.fromCharCode(byte(12),byte(13),byte(14),byte(15));
      if (kind === "VP8X") return 1 + byte(24) + 256*byte(25) + 65536*byte(26);
      if (kind === "VP8 " && byte(23) === 157 && byte(24) === 1 && byte(25) === 42) return ((byte(26) + 256*byte(27)) & 16383) || declared;
      if (kind === "VP8L" && byte(20) === 47) return 1 + byte(21) + ((byte(22) & 63) << 8);
    }
  } catch {}
  return declared;
}
export function kazuRankThumbnailSet(entries) {
  const seen = new Set();
  const ranked = entries.filter(entry => {
    if (!entry?.url || seen.has(entry.url)) return false;
    seen.add(entry.url);return true;
  }).map(entry => ({entry, width:kazuThumbnailWidth(entry), embedded:/^data:image\//i.test(entry.url)}))
    .sort((a,b) => b.width-a.width || Number(b.embedded)-Number(a.embedded))
    .map(item => item.entry);
  return {standard:ranked[0], medium:ranked[0], default:ranked.at(-1), candidates:ranked};
}

// Video thumbnails use original WebP bytes only. Never re-encode or resize.
export function kazuNativeWebpUrl(id) {
  return /^[A-Za-z0-9_-]{11}$/.test(id || "") ? "https://i.ytimg.com/vi_webp/" + id + "/hqdefault.webp" : "";
}
export function kazuIsWebp(entry) {
  const url = entry?.url || "";
  if (typeof url !== "string") return false;
  const embedded = normalizeKazuEmbeddedRaster(url);
  if (embedded) return embedded.startsWith("data:image/webp;base64,");
  return /^https:\/\/[^\s?#]+\.webp(?:[?#][^\s]*)?$/i.test(url);
}
export function kazuVideoWebpEntries(item) {
  if (!item || item.type === "channel") return [];
  const original = item.thumbnails || {};
  const supplied = [
    ...(Array.isArray(original) ? original : [original.standard,original.medium,original.default,
      ...(Array.isArray(original.candidates) ? original.candidates : [])]),
    item.base64imge,item.thumbnail,item.thumbnailUrl
  ];
  const seen = new Set(),rawSeen=new Set();
  const entries = supplied.flatMap(entry => {
    const raw = typeof entry === "string" ? {url:entry} : entry;
    const source = raw?.url || raw?.base64 || raw?.data;
    if (!source||rawSeen.has(source)) return [];
    rawSeen.add(source);
    const embedded=normalizeKazuEmbeddedRaster(source);
    const url=embedded||source;
    const webp=embedded?embedded.startsWith("data:image/webp;base64,"):typeof url==="string"&&/^https:\/\/[^\s?#]+\.webp(?:[?#][^\s]*)?$/i.test(url);
    if (!webp || seen.has(url)) return [];
    seen.add(url);
    return [{...raw,url}];
  });
  const ids = [item.videoId,item.id,...supplied.map(entry => {
    const url = typeof entry === "string" ? entry : entry?.url;
    return typeof url === "string" ? url.match(/^https:\/\/(?:img\.youtube\.com|i[1-4]?\.ytimg\.com)\/vi(?:_webp)?\/([A-Za-z0-9_-]{11})\//i)?.[1] : "";
  })];
  const nativeUrl = ids.map(kazuNativeWebpUrl).find(Boolean);
  if (nativeUrl && !seen.has(nativeUrl)) entries.push({url:nativeUrl,width:480,height:360});
  return kazuRankThumbnailSet(entries).candidates;
}
export function kazuVideoWebpSources(item) {
  return kazuVideoWebpEntries(item).map(entry=>entry.url);
}
export function kazuVideoWebpSource(item) {
  return kazuVideoWebpSources(item)[0] || "";
}
export function kazuPlaylistWebpItem(playlist) {
  const first = playlist?.items?.[0];
  return first ? {...first,thumbnail:playlist.thumbnail || first.thumbnail,thumbnailUrl:first.thumbnailUrl || first.thumbnail} : playlist;
}
export function kazuPreferWebp(items) {
  return items.map(item => {
    if (!item || item.type === "channel") return item;
    const candidates = kazuVideoWebpEntries(item);
    return {...item,thumbnails:{standard:candidates[0],medium:candidates[0],
      default:candidates.at(-1),candidates}};
  });
}
// Watch sidebar thumbnails prefer the original 1280×720 image.
export function kazuRelatedWebpSources(item) {
  const sources = kazuVideoWebpSources(item);
  const native = [item?.videoId, item?.id].map(kazuNativeWebpUrl).find(Boolean) ||
    sources.find(url => /^https:\/\/i\.ytimg\.com\/vi_webp\//.test(url));
  const hd = native?.replace(/\/[^/]+\.webp$/, "/maxresdefault.webp");
  return [...new Set([hd, ...sources].filter(Boolean))];
}
export function kazuRelatedWebpSource(item) {
  return kazuRelatedWebpSources(item)[0] || "";
}
export function kazuWebpPlaceholder(image, id) {
  const url = image?.getAttribute?.("src") || "";
  return /^https:\/\/i\.ytimg\.com\/vi_webp\/[A-Za-z0-9_-]{11}\/(?:hqdefault|maxresdefault)\.webp$/.test(url) &&
    Number(image.naturalWidth) > 0 && Number(image.naturalWidth) < 320;
}
export function kazuAdvanceWebp(image,sources) {
  if (!image || typeof image.getAttribute !== "function") return false;
  const current = image.getAttribute("src");
  const index = sources.indexOf(current);
  const next = index >= 0 ? sources[index+1] : "";
  if (next && next !== current) {
    if (image.style) image.style.display = "";
    image.src = next;
    return true;
  }
  if (image.style) image.style.display = "none";
  image.removeAttribute?.("src");
  return false;
}
export function kazuRelatedWebpError(event,item) {
  return kazuAdvanceWebp(event?.target,kazuRelatedWebpSources(item));
}
export function kazuRelatedWebpLoad(event,item) {
  if (kazuWebpPlaceholder(event?.target,item?.videoId || item?.id)) kazuRelatedWebpError(event,item);
}
