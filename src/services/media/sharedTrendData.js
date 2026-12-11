import { normalizeKazuEmbeddedRaster } from "./thumbnailDisplay.js";
import { kazuRankThumbnailSet } from "./thumbnailQuality.js";

const KAZU_TREND_DATA_URL = "https://raw.githubusercontent.com/ajgpw/youtubedata/refs/heads/main/trend-base64.json";
let kazuTrendSnapshot = null;
export function clearKazuTrendCache(){kazuTrendSnapshot=null;}
let kazuTrendRequest = null;
let kazuTrendRetryAt = 0;
export function getCachedTrendData() { return kazuTrendSnapshot; }
export async function loadSharedTrendData(fetchImpl = globalThis.fetch) {
  if (kazuTrendSnapshot) return kazuTrendSnapshot;
  if (kazuTrendRequest) return kazuTrendRequest;
  if (Date.now() < kazuTrendRetryAt) throw new Error("急上昇データの再取得待ち");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  kazuTrendRequest = (async () => {
    const response = await fetchImpl(KAZU_TREND_DATA_URL, {redirect:"follow", signal:controller.signal});
    if (!response.ok) throw new Error("データ取得失敗");
    const data = await response.json();
    if (!Array.isArray(data?.trending)) throw new Error("急上昇データ形式が不正です");
    kazuTrendSnapshot = data;
    return data;
  })();
  try { return await kazuTrendRequest; }
  catch (error) { kazuTrendRetryAt = Date.now()+30000; throw error; }
  finally { clearTimeout(timeout);kazuTrendRequest=null; }
}
export function applySharedTrendThumbnails(items, data) {
  if (!data || !Array.isArray(items)) return items;
  const wanted=new Set(items.filter(item=>item?.type==="video").map(item=>item.videoId||item.id).filter(Boolean));
  if(!wanted.size)return items;
  const byId = new Map();
  for (const key of ["trending","music","gaming"]) {
    for (const video of Array.isArray(data[key]) ? data[key] : []) {
      const id = video?.id || video?.videoId;
      if(!wanted.has(id)||byId.has(id))continue;
      const entry = video?.thumbnails?.standard;
      const url = normalizeKazuEmbeddedRaster(entry?.url);
      if (url) byId.set(id, {...entry,url});
      if(byId.size===wanted.size)break;
    }
    if(byId.size===wanted.size)break;
  }
  return items.map(item => {
    if (item?.type !== "video") return item;
    const matching = byId.get(item.videoId || item.id);
    if (!matching) return item;
    const existing = item.thumbnails || {};
    const candidates = Array.isArray(existing.candidates) ? existing.candidates : [existing.standard,existing.medium,existing.default];
    const thumbnails = kazuRankThumbnailSet([matching,...candidates]);
    // Reuse the exact home image at the same resolution; do not replace a sharper API image.
    if (existing.standard?.url === thumbnails.standard?.url && candidates.some(entry => entry?.url === matching.url)) return item;
    return {...item,thumbnails};
  });
}
