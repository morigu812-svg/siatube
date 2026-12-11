const SAMPLE_INTERVAL_MS = 100;
const DRIFT_TOLERANCE_SECONDS = 0.04;
const HARD_SYNC_SECONDS = 0.5;
const HARD_SYNC_COOLDOWN_MS = 1500;
const MAX_VIDEO_RATE_ADJUSTMENT = 0.04;

function normalizeSources(value) {
  const list = Array.isArray(value) ? value : value?.sources?.length ? value.sources : [value];
  return list.map((source) => typeof source === "string" ? { url: source } : source)
    .filter((source) => source?.url);
}

function setSources(media, sources) {
  media.querySelectorAll(":scope > source").forEach((source) => source.remove());
  media.removeAttribute("src");
  for (const source of normalizeSources(sources)) {
    const element = document.createElement("source");
    element.src = source.url;
    if (source.mimeType) element.type = source.mimeType;
    media.appendChild(element);
  }
  media.load();
}

// Video owns user commands and seeks; the uninterrupted audio clock owns drift correction.
// One controller owns both elements, including every asynchronous play request.
export function createSyncPlayback({
  video, audio, videoSources, audioSources, initialTime = 0, playbackRate = 1,
  onDrift = () => {}, onPlayError = () => {}, onPlaybackIntent = () => {}, clockOwner = "audio",
}) {
  if (clockOwner === "mp4") return createMp4AudioMasterPlayback({video,audio,videoSources,audioSources,initialTime,playbackRate,onDrift,onPlayError,onPlaybackIntent});
  if (!video || !audio) return null;
  video.__syncPlaybackCleanup?.();
  audio.__syncPlaybackCleanup?.();
  video.pause();
  audio.pause();

  let disposed = false;
  let wantsPlay = false;
  let baseRate = playbackRate;
  let timer = null;
  let generation = 0;
  let userSeeking = false;
  let internalVideoSeek = null;
  let audioSeekTarget = null;
  let lastHardSync = -Infinity;
  let largeDriftSince = null;
  const listeners = [];
  const internalPauses = new Map();
  const heldMedia = new Set();
  const pendingPlay = new Map();
  const initialPositions = new Map(initialTime > 0 ? [[video, initialTime], [audio, initialTime]] : []);
  const mediaElements = [video, audio];

  function listen(media, event, handler) {
    media.addEventListener(event, handler);
    listeners.push(() => media.removeEventListener(event, handler));
  }

  function resetRates() {
    video.playbackRate = baseRate;
    audio.playbackRate = baseRate;
    largeDriftSince = null;
  }

  function hold(media) {
    pendingPlay.delete(media);
    if (media.paused) return;
    // pause events are queued by browsers; a synchronous reentrancy flag is insufficient.
    heldMedia.add(media);
    internalPauses.set(media, (internalPauses.get(media) || 0) + 1);
    media.pause();
  }

  function pause() {
    if (wantsPlay) onPlaybackIntent(false);
    wantsPlay = false;
    generation++;
    clearTimeout(timer);
    timer = null;
    for (const media of mediaElements) hold(media);
    resetRates();
  }

  function fail(error, media, requestGeneration, request) {
    if (disposed || requestGeneration !== generation || pendingPlay.get(media) !== request) return;
    pendingPlay.delete(media);
    // A seek or a coordinated buffer hold can interrupt play without invalidating the source.
    if (error?.name === "AbortError") return;
    pause();
    onPlayError(error, media);
  }

  function start(media) {
    if (disposed || !wantsPlay || !media.paused || media.ended || pendingPlay.has(media)) return;
    heldMedia.delete(media);
    const requestGeneration = generation;
    const request = {};
    pendingPlay.set(media, request);
    try {
      Promise.resolve(media.play()).then(() => {
        if (pendingPlay.get(media) === request) pendingPlay.delete(media);
      }, (error) => fail(error, media, requestGeneration, request));
    } catch (error) {
      fail(error, media, requestGeneration, request);
    }
  }

  function seek(media, time) {
    if (media.readyState < 1 || !Number.isFinite(time)) return false;
    const target = Math.max(0, Number.isFinite(media.duration) ? Math.min(time, media.duration) : time);
    if (Math.abs(media.currentTime - target) <= 0.01) return true;
    try {
      if (media === video) internalVideoSeek = target;
      media.currentTime = target;
      return true;
    } catch {
      if (media === video) internalVideoSeek = null;
      return false;
    }
  }

  function restorePositions() {
    for (const [media, time] of initialPositions) {
      if (seek(media, time)) initialPositions.delete(media);
    }
    if (audioSeekTarget !== null && seek(audio, audioSeekTarget)) audioSeekTarget = null;
  }

  function ready(media) {
    return media.readyState >= 3 && !media.seeking && !media.error;
  }

  function observeUserPause() {
    // pause() changes .paused immediately; its event can arrive after a timeupdate/timer.
    if (wantsPlay && mediaElements.some((media) => media.paused && !media.ended &&
      !heldMedia.has(media) && !pendingPlay.has(media))) {
      pause();
      return true;
    }
    return false;
  }

  function resume() {
    if (disposed || !wantsPlay || observeUserPause()) return;
    restorePositions();
    if (userSeeking || initialPositions.size || audioSeekTarget !== null) return;
    if (!mediaElements.every(ready)) return;
    // Invoke both play methods in the same task, without awaiting the first promise.
    start(video);
    start(audio);
  }

  function schedule() {
    if (timer !== null || disposed || !wantsPlay) return;
    // Timers also run when requestAnimationFrame is suspended (background/PiP).
    timer = setTimeout(() => {
      timer = null;
      sample();
      schedule();
    }, SAMPLE_INTERVAL_MS);
  }

  function play() {
    if (disposed) return;
    if (!wantsPlay) {
      wantsPlay = true;
      onPlaybackIntent(true);
      generation++;
      resetRates();
      if (!initialPositions.size) audioSeekTarget = video.currentTime;
    }
    restorePositions();
    // Keep user activation for both media, even if metadata has not arrived yet.
    start(video);
    start(audio);
    schedule();
  }

  function sample() {
    if (disposed || !wantsPlay || observeUserPause()) return;
    restorePositions();
    if (userSeeking || initialPositions.size || audioSeekTarget !== null || !mediaElements.every(ready)) {
      resetRates();
      // Leave the starved element waiting; hold its peer so neither clock runs ahead.
      if (!ready(video) || userSeeking) hold(audio);
      if (!ready(audio)) hold(video);
      return;
    }
    resume();
    if (video.paused || audio.paused || audio.ended) return;
    const diff = video.currentTime - audio.currentTime;
    if (!Number.isFinite(diff)) return;
    onDrift(diff);
    const now = performance.now();
    if (Math.abs(diff) >= HARD_SYNC_SECONDS) {
      largeDriftSince ??= now;
      if (now - largeDriftSince >= 300 && now - lastHardSync >= HARD_SYNC_COOLDOWN_MS) {
        // Correct the silent video, preserving the audio timeline and pitch.
        seek(video, audio.currentTime);
        lastHardSync = now;
        resetRates();
        return;
      }
    } else {
      largeDriftSince = null;
    }
    const adjustment = Math.abs(diff) <= DRIFT_TOLERANCE_SECONDS ? 0
      : Math.max(-MAX_VIDEO_RATE_ADJUSTMENT, Math.min(MAX_VIDEO_RATE_ADJUSTMENT, diff * 0.25));
    video.playbackRate = baseRate * (1 - adjustment);
    audio.playbackRate = baseRate;
  }

  listen(video, "play", () => {
    if (!video.paused) {
      heldMedia.delete(video);
      play();
    }
  });
  for (const media of mediaElements) {
    listen(media, "pause", () => {
      const count = internalPauses.get(media) || 0;
      if (count) {
        internalPauses.set(media, count - 1);
        return;
      }
      if (media === audio && audio.ended && !video.ended) return;
      if (media.paused) pause();
    });
    listen(media, "waiting", () => {
      if (!wantsPlay || ready(media)) return;
      resetRates();
      hold(media === video ? audio : video);
    });
    for (const event of ["loadedmetadata", "canplay", "playing", "progress", "seeked"]) {
      listen(media, event, () => {
        if (disposed) return;
        restorePositions();
        resume();
      });
    }
    listen(media, "timeupdate", sample);
    listen(media, "error", pause);
  }
  listen(video, "seeking", () => {
    if (internalVideoSeek !== null && Math.abs(video.currentTime - internalVideoSeek) < 0.05) return;
    internalVideoSeek = null;
    initialPositions.clear();
    userSeeking = true;
    audioSeekTarget = video.currentTime;
    hold(audio);
    resetRates();
    restorePositions();
  });
  listen(video, "seeked", () => {
    internalVideoSeek = null;
    if (userSeeking) {
      audioSeekTarget = video.currentTime;
      userSeeking = false;
    }
    restorePositions();
    resume();
  });
  listen(video, "volumechange", () => {
    audio.volume = video.volume;
    audio.muted = video.muted;
  });
  listen(video, "ended", pause);


  function dispose() {
    if (disposed) return;
    disposed = true;
    listeners.forEach((remove) => remove());
    pause();
    for (const media of mediaElements) {
      if (media.__syncPlaybackCleanup === dispose) delete media.__syncPlaybackCleanup;
    }
  }

  video.__syncPlaybackCleanup = dispose;
  audio.__syncPlaybackCleanup = dispose;
  // Only the video controls autoplay, looping, volume and the visible playback state.
  audio.autoplay = false;
  audio.loop = false;
  audio.volume = video.volume;
  audio.muted = video.muted;
  resetRates();
  onDrift(0);
  setSources(video, videoSources);
  setSources(audio, normalizeSources(audioSources).slice(0, 1));
  return {
    play, pause, dispose,
    get wantsPlay() { return wantsPlay; },
    setPlaybackRate(rate) { baseRate = rate; resetRates(); },
  };
}

/**
 * Split MP4 has one master clock: the audible track.
 * Native buffering never causes an automatic seek of audio or a backward seek of video.
 * Only explicit user seeks change the audio position. Video can catch up forwards,
 * but cannot repeatedly pause/restart the music while its own buffer fills.
 */
function createMp4AudioMasterPlayback({
  video, audio, videoSources, audioSources, initialTime = 0, playbackRate = 1,
  onDrift = () => {}, onPlayError = () => {}, onPlaybackIntent = () => {},
}) {
  if (!video || !audio) return null;
  video.__syncPlaybackCleanup?.();
  audio.__syncPlaybackCleanup?.();
  video.pause();
  audio.pause();

  let disposed = false, wantsPlay = false, timer = null, generation = 0;
  let baseRate = Number(playbackRate) > 0 ? Number(playbackRate) : 1;
  let userSeeking = false, internalVideoSeek = null, audioTarget = null;
  let videoHeld = false, audioHeldForSeek = false, backgroundVideoHeld = false;
  const musicDocument = globalThis.document?.documentElement?.dataset?.kazuEdition === "music" ? globalThis.document : null;
  let audioClock = 0, audioAdvancedAt = performance.now();
  let lastForwardSync = -Infinity, lagSince = null;
  const pending = new Map(), internalPauses = new Map(), listeners = [];
  const now = () => performance.now();

  function listen(media, type, fn) {
    media.addEventListener(type, fn);
    listeners.push(() => media.removeEventListener(type, fn));
  }
  function setRate(media, rate) {
    if (Math.abs(Number(media.playbackRate) - rate) > 0.004) media.playbackRate = rate;
  }
  function resetVideoRate() { setRate(video, baseRate); lagSince = null; }
  function internalPause(media) {
    pending.delete(media);
    if (media.paused) return;
    internalPauses.set(media, (internalPauses.get(media) || 0) + 1);
    media.pause();
  }
  function pause() {
    const changed = wantsPlay;
    wantsPlay = false;
    generation++;
    clearTimeout(timer); timer = null;
    pending.clear();
    videoHeld = audioHeldForSeek = backgroundVideoHeld = false;
    internalPause(video);
    internalPause(audio);
    resetVideoRate();
    if (changed) onPlaybackIntent(false);
  }
  function interrupted(error, media) {
    if (disposed || !wantsPlay) return;
    pause();
    onPlayError(error, media);
  }
  function start(media) {
    if (disposed || !wantsPlay || !media.paused || media.ended || pending.has(media)) return;
    const request = {}, epoch = generation;
    pending.set(media, request);
    const fail = error => {
      if (disposed || epoch !== generation || pending.get(media) !== request) return;
      pending.delete(media);
      // A browser interruption needs a fresh play gesture, not an automatic retry loop.
      interrupted(error?.name === "AbortError" ? {name:"NotAllowedError",message:"Playback interrupted"} : error, media);
    };
    try {
      Promise.resolve(media.play()).then(() => {
        if (pending.get(media) === request) pending.delete(media);
      }, fail);
    } catch (error) { fail(error); }
  }
  function holdVideo() {
    if (!wantsPlay || video.ended) return;
    videoHeld = true;
    resetVideoRate();
    internalPause(video);
  }
  // Music can keep an already-playing audible track while the OS suspends
  // the silent video. Never restart paused audio or override user/OS audio stops.
  function syncBackgroundVideo() {
    if (!musicDocument || !wantsPlay || audio.paused || audio.ended) return false;
    if (musicDocument.hidden) {
      backgroundVideoHeld = true;
      if (!videoHeld || !video.paused) holdVideo();
      return true;
    }
    if (backgroundVideoHeld) {
      backgroundVideoHeld = false;
      if (!video.ended && Number.isFinite(audio.currentTime) &&
          video.currentTime < audio.currentTime - 0.15 && video.readyState >= 1) {
        // Restore only the silent picture, not the audio clock.
        try { internalVideoSeek = audio.currentTime; video.currentTime = audio.currentTime; }
        catch { internalVideoSeek = null; }
      }
    }
    return false;
  }
  function applyAudioTarget() {
    if (audioTarget === null || audio.readyState < 1 || audio.seeking) return;
    const target = Math.max(0, Number.isFinite(audio.duration) ? Math.min(audioTarget, audio.duration) : audioTarget);
    if (Math.abs(audio.currentTime - target) <= 0.02 && !audio.ended) { audioTarget = null; return; }
    try { audio.currentTime = target; audioTarget = null; } catch {}
  }
  function restoreInitialVideo() {
    if (!(initialTime > 0) || video.readyState < 1) return;
    const target = Math.max(0, Number.isFinite(video.duration) ? Math.min(initialTime, video.duration) : initialTime);
    initialTime = 0;
    try { internalVideoSeek = target; video.currentTime = target; } catch { internalVideoSeek = null; }
  }
  function resumeAudioAfterSeek() {
    if (disposed || !wantsPlay || userSeeking || audioTarget !== null || audio.seeking || !audioHeldForSeek || audio.readyState < 2) return;
    audioHeldForSeek = false;
    audioClock = audio.currentTime;
    audioAdvancedAt = now();
    start(audio);
  }
  function schedule() {
    if (disposed || !wantsPlay || timer !== null) return;
    timer = setTimeout(() => { timer = null; sample(); schedule(); }, 150);
  }
  function play() {
    if (disposed) return;
    if (wantsPlay) {
      // Native play events from an internal video resume must not seek/restart audio.
      if (videoHeld && !video.paused) internalPause(video);
      return;
    }
    wantsPlay = true;
    generation++;
    videoHeld = false;
    resetVideoRate();
    setRate(audio, baseRate);
    onPlaybackIntent(true);
    restoreInitialVideo();
    // A fresh gesture can replay an ended track; ordinary resumes preserve audio time.
    if (audio.ended && !video.ended) audioTarget = video.currentTime;
    applyAudioTarget();
    audioClock = audio.currentTime;
    audioAdvancedAt = now();
    if (audioTarget !== null || userSeeking || audio.seeking) {
      audioHeldForSeek = true;
      holdVideo();
      resumeAudioAfterSeek();
    } else {
      audioHeldForSeek = false;
      // Both calls happen in the user gesture task on Safari.
      start(audio);
      if (wantsPlay) start(video);
    }
    schedule();
  }
  function bufferedAt(media, position) {
    try {
      for (let i = 0; i < media.buffered.length; i++) {
        if (media.buffered.start(i) <= position + 0.025 &&
            media.buffered.end(i) >= position + 0.10) return true;
      }
    } catch {}
    return false;
  }
  function sample() {
    if (disposed || !wantsPlay) return;
    if (userSeeking) return;
    restoreInitialVideo();
    applyAudioTarget();
    if (audioTarget !== null || audio.seeking || audioHeldForSeek) {
      holdVideo();
      resumeAudioAfterSeek();
      return;
    }
    if (audio.ended) { pause(); return; }
    // Only native video user pause is a user command. An unexpected audio pause
    // is an interruption and must not silently leave the video playing.
    if (audio.paused && !pending.has(audio)) {
      interrupted({name:"NotAllowedError",message:"Audio playback interrupted"}, audio);
      return;
    }
    if (syncBackgroundVideo()) return;
    if (video.paused && !videoHeld && !video.ended && !pending.has(video)) { pause(); return; }
    const t = now(), a = Number(audio.currentTime), v = Number(video.currentTime);
    if (!Number.isFinite(a) || !Number.isFinite(v)) return;
    if (Math.abs(a - audioClock) > 0.005) { audioClock = a; audioAdvancedAt = t; }
    const diff = v - a;
    onDrift(diff);
    const audioFlowing = !audio.paused && audio.readyState >= 2 && !audio.seeking &&
      t - audioAdvancedAt < 500;
    if (!audioFlowing) {
      // Let native audio buffering recover on its own. Never pause it because
      // the video is waiting, and never let video run far into silence.
      if (diff > 0.30 && t - audioAdvancedAt >= 350) holdVideo();
      return;
    }
    if (videoHeld) {
      // One held video resumes only after audio catches up; no repeated play calls.
      if (diff > 0.18 || video.seeking || video.readyState < 2) return;
      videoHeld = false;
      start(video);
      return;
    }
    if (video.ended || video.seeking || video.paused || video.readyState < 2) return;
    if (diff > 1.0) { holdVideo(); return; }
    if (diff < -0.8) {
      lagSince ??= t;
      if (t - lagSince >= 450 && t - lastForwardSync >= 3000 && bufferedAt(video, a)) {
        // Strictly forward catch-up of the silent video only, in buffered data.
        try { internalVideoSeek = a; video.currentTime = a; lastForwardSync = t; } catch { internalVideoSeek = null; }
        resetVideoRate();
        return;
      }
    } else lagSince = null;
    // Keep audio pitch, rate and position untouched by every automatic drift sample.
    const adjustment = Math.abs(diff) <= 0.12 ? 0 : Math.max(-0.04, Math.min(0.04, -diff * 0.20));
    setRate(video, baseRate * (1 + adjustment));
  }

  if (musicDocument?.addEventListener) listen(musicDocument, "visibilitychange", sample);
  listen(video, "play", () => { if (!video.paused) play(); });
  for (const media of [video, audio]) {
    listen(media, "pause", () => {
      const count = internalPauses.get(media) || 0;
      if (count) { internalPauses.set(media, count - 1); return; }
      if (!wantsPlay || !media.paused || media.ended) return;
      if (media === audio && !userSeeking && !audioHeldForSeek) {
        interrupted({name:"NotAllowedError",message:"Audio playback interrupted"}, audio);
      } else if (media === video && !videoHeld && !syncBackgroundVideo()) pause();
    });
    listen(media, "error", () => { if (wantsPlay) pause(); });
  }
  listen(video, "loadedmetadata", restoreInitialVideo);
  listen(video, "seeking", () => {
    if (internalVideoSeek !== null && Math.abs(video.currentTime - internalVideoSeek) < 0.15) return;
    internalVideoSeek = null;
    initialTime = 0;
    userSeeking = true;
    audioTarget = null;
    audioHeldForSeek = true;
    internalPause(audio);
    resetVideoRate();
  });
  listen(video, "seeked", () => {
    if (internalVideoSeek !== null) {
      const internal = Math.abs(video.currentTime - internalVideoSeek) < 0.15;
      internalVideoSeek = null;
      if (internal && !userSeeking) return;
    }
    if (!userSeeking) return;
    userSeeking = false;
    audioTarget = video.currentTime;
    applyAudioTarget();
    if (wantsPlay) { holdVideo(); resumeAudioAfterSeek(); }
    else audioHeldForSeek = false;
  });
  for (const type of ["loadedmetadata", "seeked", "canplay"]) {
    listen(audio, type, () => { applyAudioTarget(); resumeAudioAfterSeek(); });
  }
  listen(video, "volumechange", () => { audio.volume = video.volume; audio.muted = video.muted; });
  // The audio track, not a prematurely ended silent video, completes a song.
  listen(audio, "ended", () => { if (audio.ended) pause(); });

  function dispose() {
    if (disposed) return;
    disposed = true;
    listeners.forEach(remove => remove());
    pause();
    for (const media of [video, audio]) if (media.__syncPlaybackCleanup === dispose) delete media.__syncPlaybackCleanup;
  }
  video.__syncPlaybackCleanup = audio.__syncPlaybackCleanup = dispose;
  audio.autoplay = false; audio.loop = false;
  audio.volume = video.volume; audio.muted = video.muted;
  setRate(audio, baseRate); setRate(video, baseRate);
  if (initialTime > 0) audioTarget = initialTime;
  setSources(video, videoSources);
  setSources(audio, normalizeSources(audioSources).slice(0, 1));
  return { play, pause, dispose, get wantsPlay() { return wantsPlay; },
    setPlaybackRate(rate) { if (Number.isFinite(rate) && rate > 0) { baseRate = rate; setRate(audio, rate); resetVideoRate(); } } };
}
