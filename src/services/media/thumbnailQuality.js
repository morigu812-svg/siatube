// Inspect image headers without resizing, decoding pixels or changing the bytes.
export function kazuThumbnailWidth(entry) {
  const source = entry?.url || "";
  const declared = Number(entry?.width) || 0;
  const match = /^data:image\/(jpeg|png|webp);base64,/i.exec(source);
  if (!match) return declared;
  try {
    const encoded = source.slice(match[0].length, match[0].length + 65536);
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    const bytes = [];
    let value = 0, bits = 0;
    for (const c of encoded) {
      const d = alphabet.indexOf(c);
      if (d < 0) break;
      value = (value << 6) | d;
      bits += 6;
      if (bits >= 8) { bits -= 8; bytes.push((value >> bits) & 255); }
    }
    const be16 = i => bytes[i] * 256 + bytes[i+1];
    const be32 = i => be16(i) * 65536 + be16(i+2);
    if (match[1].toLowerCase() === "png" && bytes.length >= 24) return be32(16) || declared;
    if (match[1].toLowerCase() === "jpeg" && bytes[0] === 255 && bytes[1] === 216) {
      let p = 2;
      while (p + 4 < bytes.length) {
        if (bytes[p++] !== 255) break;
        while (bytes[p] === 255) p++;
        const marker = bytes[p++];
        if (marker === 218 || marker === 217) break;
        if (marker === 1 || (marker >= 208 && marker <= 216)) continue;
        const length = be16(p);
        if (length < 2 || p + length > bytes.length) break;
        if (marker >= 192 && marker <= 207 && ![196,200,204].includes(marker) && length >= 7) {
          return be16(p+5) || declared;
        }
        p += length;
      }
    }
    if (match[1].toLowerCase() === "webp" && bytes.length >= 30) {
      const kind = String.fromCharCode(...bytes.slice(12,16));
      if (kind === "VP8X") return 1 + bytes[24] + 256*bytes[25] + 65536*bytes[26];
      if (kind === "VP8 " && bytes[23] === 157 && bytes[24] === 1 && bytes[25] === 42) return ((bytes[26] + 256*bytes[27]) & 16383) || declared;
      if (kind === "VP8L" && bytes[20] === 47) return 1 + bytes[21] + ((bytes[22] & 63) << 8);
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
