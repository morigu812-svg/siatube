// Normalize images already supplied by the API. No additional network requests.
export function normalizeEmbeddedImage(src) {
  if (typeof src !== "string" || !src) return src;
  let data;
  if (/^data:image\/[^;,]+;base64,/i.test(src)) {
    data = src.slice(src.indexOf(",") + 1);
  } else if (src.length > 64 && /^[A-Za-z0-9+/\s]+={0,2}$/.test(src)) {
    data = src;
  } else return src;
  data = data.replace(/\s/g, "");
  let mime = "";
  if (data.startsWith("/9j/")) mime = "image/jpeg";
  else if (data.startsWith("iVBORw0KGgo")) mime = "image/png";
  else if (data.startsWith("UklGR")) mime = "image/webp";
  else if (data.startsWith("R0lGOD")) mime = "image/gif";
  return mime ? "data:" + mime + ";base64," + data : src;
}

export function installThumbnailDisplay() {
  if (typeof document === "undefined" || !document.body) return;
  const selector = [
    ".thumbnail-wrapper img", ".thumbnail-frame img", ".thumb-wrapper img",
    ".thumbnail-link img", "img.thumbnail", "img.thumb-img"
  ].join(",");
  const processed = new WeakMap();
  function convert(img) {
    if (!(img instanceof HTMLImageElement) || !img.matches(selector)) return;
    if (img.closest(".channel-thumbnail-wrapper")) return;
    const src = img.getAttribute("src") || "";
    if (!src) return;
    const normalized = normalizeEmbeddedImage(src);
    if (normalized !== src) { img.src = normalized; return; }
    // Preserve original JPEG bytes; convert only other loaded embedded images.
    if (!/^data:image\/(?:png|webp|gif);base64,/i.test(src)) return;
    if (!img.complete || !img.naturalWidth || !img.naturalHeight) return;
    if (img.currentSrc && img.currentSrc !== img.src) return;
    if (processed.get(img) === src) return;
    processed.set(img, src);
    let canvas;
    try {
      canvas = document.createElement("canvas");
      const scale = Math.min(1, 1280 / img.naturalWidth, 1280 / img.naturalHeight);
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.fillStyle = "#080f1c";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const jpeg = canvas.toDataURL("image/jpeg", 0.97);
      if (jpeg.startsWith("data:image/jpeg;base64,/9j/") &&
          img.getAttribute("src") === src) img.src = jpeg;
    } catch {
      // Retain the original if conversion is unavailable.
    } finally {
      if (canvas) { canvas.width = 0; canvas.height = 0; }
    }
  }
  document.addEventListener("load", event => convert(event.target), true);
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === "attributes") { convert(record.target); continue; }
      for (const node of record.addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.matches(selector)) convert(node);
        node.querySelectorAll(selector).forEach(convert);
      }
    }
  });
  observer.observe(document.body, {
    childList: true, subtree: true, attributes: true, attributeFilter: ["src"]
  });
  document.querySelectorAll(selector).forEach(convert);
}
