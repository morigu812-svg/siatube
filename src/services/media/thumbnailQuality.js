import { normalizeKazuImageSource } from "./thumbnailDisplay.js";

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

// Video thumbnails use JPEG sources only; preserve the original JPEG bytes.
export function kazuJpeg360Url(id) {
  return /^[A-Za-z0-9_-]{11}$/.test(id || "") ? "https://img.youtube.com/vi/" + id + "/hqdefault.jpg" : "";
}
export function kazuIsJpeg(entry) {
  const url = normalizeKazuImageSource(entry?.url || "") || "";
  return /^data:image\/jpeg;base64,\/9j\//i.test(url) ||
    /^https:\/\/[^\s]+\.jpe?g(?:[?#][^\s]*)?$/i.test(url);
}
export function kazuVideoJpegEntries(item, prefer360 = false) {
  if (!item || item.type === "channel") return [];
  const original = item.thumbnails || {};
  const supplied = [original.standard,original.medium,original.default,
    ...(Array.isArray(original.candidates) ? original.candidates : []),
    {url:item.base64imge || item.thumbnail || item.thumbnailUrl || ""}];
  const seen = new Set();
  const entries = supplied.flatMap(entry => {
    const raw = typeof entry === "string" ? {url:entry} : entry;
    if (!raw?.url) return [];
    const url = normalizeKazuImageSource(raw.url);
    if (!kazuIsJpeg({url}) || seen.has(url)) return [];
    seen.add(url);
    return [{...raw,url}];
  });
  const nativeUrl = kazuJpeg360Url(item.videoId || item.id);
  const native = nativeUrl ? {url:nativeUrl,width:480,height:360,kazuJpeg360:true} : null;
  if (prefer360) {
    const sharp = entries.find(entry => kazuThumbnailWidth(entry) >= 360);
    const primary = sharp || native || entries[0];
    const unique = new Set();
    return [primary,native,...entries].filter(entry => {
      if (!entry?.url || unique.has(entry.url)) return false;
      unique.add(entry.url);return true;
    });
  }
  return native && !seen.has(native.url) ? [...entries,native] : entries;
}
export function kazuVideoJpegSources(item, prefer360 = false) {
  return kazuVideoJpegEntries(item,prefer360).map(entry=>entry.url);
}
export function kazuPreferJpeg360(items) {
  return items.map(item => {
    if (!item || item.type === "channel") return item;
    const candidates = kazuVideoJpegEntries(item,true);
    return {...item,thumbnails:{standard:candidates[0],medium:candidates[1] || candidates[0],
      default:candidates.at(-1),candidates}};
  });
}
export function kazuRelatedJpegSource(item) {
  return kazuVideoJpegSources(item,true)[0];
}
export function kazuJpegPlaceholder(image, id) {
  return !!image && image.getAttribute?.("src") === kazuJpeg360Url(id) &&
    Number(image.naturalWidth) > 0 && Number(image.naturalWidth) < 320;
}
export function kazuAdvanceJpeg(image,sources) {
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
export function kazuRelatedJpegError(event,item) {
  return kazuAdvanceJpeg(event?.target,kazuVideoJpegSources(item,true));
}
export function kazuRelatedJpegLoad(event,item) {
  if (kazuJpegPlaceholder(event?.target,item?.videoId || item?.id)) kazuRelatedJpegError(event,item);
}
