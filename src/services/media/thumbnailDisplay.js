// Normalize only embedded raster images, never fetch or rewrite remote URLs.
const KAZU_B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const KAZU_IMAGE_LIMIT = 16 * 1024 * 1024;
const kazuConversions = new WeakMap();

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

export function normalizeKazuEmbeddedRaster(value) {
  return kazuEmbeddedRaster(value)?.source || "";
}

export function normalizeKazuImageSource(value) {
  return normalizeKazuEmbeddedRaster(value) || value;
}

// Convert a successfully decoded embedded image, not an HTTP resource. A second
// load event completes the ordered queue. Preserve the corrected original on error.
export function onKazuThumbnailLoad(event) {
  const image = event?.currentTarget || event?.target;
  const source = image?.getAttribute?.("src");
  if (!source || !image.naturalWidth || !image.naturalHeight) return false;
  const previous = kazuConversions.get(image);
  if (previous?.converted === source || (previous?.original === source && previous.restored)) return false;
  if (previous?.original === source) {
    image.src = previous.converted;
    return true;
  }
  const raster = kazuEmbeddedRaster(source);
  if (!raster || raster.mime === "image/jpeg") return false;
  let canvas;
  try {
    canvas = image.ownerDocument.createElement("canvas");
    const scale = Math.min(1, 1280 / Math.max(image.naturalWidth, image.naturalHeight));
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return false;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    const converted = canvas.toDataURL("image/jpeg", 0.9);
    if (!/^data:image\/jpeg;base64,\/9j\//i.test(converted)) return false;
    kazuConversions.set(image, { original: raster.source, converted, restored: false });
    image.src = converted;
    return true;
  } catch { return false; }
  finally { if (canvas) { canvas.width = 0; canvas.height = 0; } }
}

export function restoreKazuThumbnail(event) {
  const image = event?.currentTarget || event?.target;
  const previous = image && kazuConversions.get(image);
  if (!previous || previous.restored || image.getAttribute?.("src") !== previous.converted) return false;
  previous.restored = true;
  image.src = previous.original;
  return true;
}
