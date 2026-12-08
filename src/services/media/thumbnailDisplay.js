// Normalize images already supplied by the API. No additional network requests.
export function normalizeEmbeddedImage(src) {
  if (typeof src !== "string" || !src) return src;
  // Browser Base64 decoders already accept ASCII whitespace. A matching
  // JPEG header does not need to be copied or scanned again.
  if (src.startsWith("data:image/jpeg;base64,/9j/")) return src;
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

// Defer JPEG encoding until idle and process a single thumbnail at a time.
export function installThumbnailDisplay() {
  if (typeof document === "undefined" || !document.body) return;
  const selector = [
    ".thumbnail-wrapper img", ".thumbnail-frame img", ".thumb-wrapper img",
    ".thumbnail-link img", "img.thumbnail", "img.thumb-img"
  ].join(",");
  const checked = new WeakMap();
  const processed = new WeakMap();
  const queue = new Map();
  let scheduled = false;
  let running = false;

  function ready(img, src) {
    return img.isConnected && img.getAttribute("src") === src &&
      img.complete && img.naturalWidth > 0 && img.naturalHeight > 0 &&
      (!img.currentSrc || img.currentSrc === img.src);
  }

  function jpegData(canvas) {
    if (typeof canvas.toBlob !== "function" || typeof FileReader !== "function") {
      return Promise.resolve(canvas.toDataURL("image/jpeg", 0.97));
    }
    return new Promise(resolve => {
      canvas.toBlob(blob => {
        if (!blob || blob.type !== "image/jpeg") { resolve(""); return; }
        const reader = new FileReader();
        reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
        reader.onerror = reader.onabort = () => resolve("");
        try { reader.readAsDataURL(blob); } catch { resolve(""); }
      }, "image/jpeg", 0.97);
    });
  }

  function schedule() {
    if (scheduled || running || !queue.size) return;
    scheduled = true;
    const run = () => { scheduled = false; void drain(); };
    if (typeof globalThis.requestIdleCallback === "function") {
      globalThis.requestIdleCallback(run, { timeout: 250 });
    } else {
      setTimeout(run, 16);
    }
  }

  async function drain() {
    if (running || !queue.size) return;
    running = true;
    const [img, src] = queue.entries().next().value;
    queue.delete(img);
    let canvas;
    try {
      if (!ready(img, src) || processed.get(img) === src) return;
      processed.set(img, src);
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
      const jpeg = await jpegData(canvas);
      if (jpeg.startsWith("data:image/jpeg;base64,/9j/") && ready(img, src)) {
        checked.set(img, jpeg);
        img.src = jpeg;
      }
    } catch {
      // Keep the original if conversion is unavailable.
    } finally {
      if (canvas) { canvas.width = 0; canvas.height = 0; }
      running = false;
      schedule();
    }
  }

  function inspect(img) {
    if (!(img instanceof HTMLImageElement) || !img.isConnected ||
        !img.matches(selector) || img.closest(".channel-thumbnail-wrapper")) return;
    const src = img.getAttribute("src") || "";
    if (!src) return;
    if (checked.get(img) !== src) {
      const normalized = normalizeEmbeddedImage(src);
      checked.set(img, normalized);
      if (normalized !== src) { img.src = normalized; return; }
    }
    if (!/^data:image\/(?:png|webp|gif);base64,/i.test(src) ||
        processed.get(img) === src || queue.get(img) === src || !ready(img, src)) return;
    queue.set(img, src);
    schedule();
  }

  document.addEventListener("load", event => inspect(event.target), true);
  if (typeof MutationObserver === "function") {
    const observer = new MutationObserver(records => {
      const candidates = new Set();
      for (const record of records) {
        if (record.type === "attributes") {
          if (record.target instanceof HTMLImageElement) candidates.add(record.target);
          continue;
        }
        for (const node of record.addedNodes) {
          if (!(node instanceof Element) || !node.isConnected) continue;
          if (node instanceof HTMLImageElement) candidates.add(node);
          node.querySelectorAll("img").forEach(img => candidates.add(img));
        }
      }
      candidates.forEach(inspect);
      for (const img of queue.keys()) if (!img.isConnected) queue.delete(img);
    });
    observer.observe(document.body, {
      childList: true, subtree: true, attributes: true, attributeFilter: ["src"]
    });
  }
  document.querySelectorAll(selector).forEach(inspect);
}
