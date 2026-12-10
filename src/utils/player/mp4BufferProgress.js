export function getMp4BufferedPercent(media, decimal = false) {
  const duration = media?.duration;
  if (!Number.isFinite(duration) || duration <= 0 || !media.buffered) return null;
  let seconds = 0, end = 0;
  try {
    for (let i = 0; i < media.buffered.length; i++) {
      const start = Math.max(end, 0, media.buffered.start(i));
      const stop = Math.min(duration, media.buffered.end(i));
      if (!Number.isFinite(start) || !Number.isFinite(stop)) continue;
      if (stop > start) { seconds += stop - start; end = stop; }
    }
  } catch { return null; }
  return Math.min(100, Math.max(0, (decimal ? Math.floor(seconds / duration * 1000) / 10 : Math.floor(seconds / duration * 100))));
}
