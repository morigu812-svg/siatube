// Durable metadata only: no media URLs, blobs, or expiring tokens.
const prefix = 'kazu-playback-position-v1:';
export function readPlaybackProgress(id, storage = globalThis.localStorage) {
  try {
    const row = JSON.parse(storage.getItem(prefix + id) || 'null');
    return row && Number.isFinite(row.position) && row.position >= 0 ? row : null;
  } catch { return null; }
}
export function savePlaybackProgress(id, position, duration, ended = false, storage = globalThis.localStorage) {
  if (!/^[\w-]{11}$/.test(id || '') || !Number.isFinite(position) || position < 0) return false;
  const length = Number.isFinite(duration) && duration > 0 ? duration : 0;
  const complete = ended || (length > 0 && position >= length - 1);
  try {
    storage.setItem(prefix + id, JSON.stringify({position:complete ? 0 : position, duration:length, complete, updatedAt:Date.now()}));
    return true;
  } catch { return false; }
}
export function removePlaybackProgress(id, storage = globalThis.localStorage) {
  try { storage.removeItem(prefix + id); } catch {}
}
export function clearPlaybackProgress(storage = globalThis.localStorage) {
  try { for (let i=storage.length-1;i>=0;i--) { const key=storage.key(i); if(key?.startsWith(prefix))storage.removeItem(key); } } catch {}
}
export function progressStart(row, duration = 0) {
  if (!row || row.complete || !Number.isFinite(row.position) || row.position < 1 || (duration > 0 && row.position >= duration - 1)) return 0;
  return row.position;
}
// A binding is scoped to one ID, so a route change cannot write the old clock
// under the new video's key. Source/quality replacements get their own restore.
export function bindPlaybackProgress(host, id, {win=globalThis.window, doc=globalThis.document, storage=globalThis.localStorage, now=Date.now} = {}) {
  const restored = new WeakSet();
  let saved = readPlaybackProgress(id, storage), lastWrite = 0, disposed = false;
  const primary = () => host.querySelector('video') || host.querySelector('audio');
  function restore(media) {
    if (!media || restored.has(media) || !(media.readyState >= 1)) return;
    const target = progressStart(saved, media.duration);
    try {
      if (target && Math.abs(media.currentTime-target) > 0.25) media.currentTime = target;
      restored.add(media);
    } catch {}
  }
  function flush(ended = false) {
    const media = primary();
    if (!media || !restored.has(media) || media.seeking || !Number.isFinite(media.currentTime)) return;
    // An untouched replacement/loading element must never erase a saved clock.
    if (!ended && media.currentTime === 0 && saved?.position > 0) return;
    if(savePlaybackProgress(id, media.currentTime, media.duration, ended, storage))saved=readPlaybackProgress(id, storage);
    lastWrite=now();
  }
  function event(e) {
    const media=e.target;
    if (!media?.matches?.('video,audio')) return;
    if (e.type==='loadedmetadata'||e.type==='canplay') {
      restore(media);
      for(const item of host.querySelectorAll('video,audio'))restore(item);
      return;
    }
    if (media!==primary()) return;
    if(e.type==='ended')flush(true);
    else if(e.type==='pause'||e.type==='seeked'||now()-lastWrite>=3000)flush();
  }
  const types=['loadedmetadata','canplay','timeupdate','pause','seeked','ended'];
  for(const type of types)host.addEventListener(type,event,true);
  const hidden=()=>{if(doc.hidden)flush();};
  const pagehide=()=>flush();
  win.addEventListener('pagehide',pagehide);
  doc.addEventListener('visibilitychange',hidden);
  for(const media of host.querySelectorAll('video,audio'))restore(media);
  return ()=>{if(disposed)return;disposed=true;flush();for(const type of types)host.removeEventListener(type,event,true);win.removeEventListener('pagehide',pagehide);doc.removeEventListener('visibilitychange',hidden);};
}
