export function shortViewCount(value) {
  if (value && typeof value === "object") return shortViewCount(value.raw) || shortViewCount(value.full) || shortViewCount(value.short);
  if (typeof value === "number") return Number.isFinite(value) && value >= 0 ? value : 0;
  const text = String(value ?? "").normalize("NFKC").replace(/,/g,"").trim();
  const match = text.match(/(\d+(?:\.\d+)?)\s*(億|万|千|[kmb])?/i);
  if (!match) return 0;
  const scale = {"億":1e8,"万":1e4,"千":1e3,k:1e3,m:1e6,b:1e9};
  return Number(match[1]) * (scale[(match[2] || "").toLowerCase()] || 1);
}

export function rankShorts(items, seen = new Set(), minimumViews = 0) {
  const minimum=Number.isFinite(Number(minimumViews)) ? Math.max(0,Number(minimumViews)) : 0;
  const candidates = new Map();
  function collect(item, inherited = false) {
    if (!item || typeof item !== "object") return;
    const type = String(item.type || item.contentType || "").toLowerCase();
    const explicit = inherited || type === "short" || type === "shorts";
    const id = String(item.videoId || item.id || "");
    if (explicit && /^[A-Za-z0-9_-]{11}$/.test(id) && !seen.has(id) && !item.isLive && !item.isUpcoming) {
      const views = shortViewCount(item.viewCounts) || shortViewCount(item.viewCount) || shortViewCount(item.views) || shortViewCount(item.viewCountText);
      const record = {id, title: String(item.title || "ショート"), channel: String(item.channelName || item.author || item.channel || ""), views};
      if (views>=minimum && (!candidates.has(id) || candidates.get(id).views < views)) candidates.set(id, record);
    }
    if (explicit && Array.isArray(item.items)) for(const child of item.items) collect(child, true);
  }
  for(const item of Array.isArray(items) ? items : []) collect(item);
  return [...candidates.values()].sort((a,b)=>b.views-a.views);
}

export function advanceShortCursor(cursor, continuationToken, usedTokens, queryCount) {
  const next=typeof continuationToken==="string" ? continuationToken.trim() : "";
  const key=cursor.queryIndex+":"+next;
  if(next && !usedTokens.has(key)){usedTokens.add(key);return {queryIndex:cursor.queryIndex,token:next};}
  return {queryIndex:Math.min(queryCount,cursor.queryIndex+1),token:""};
}
