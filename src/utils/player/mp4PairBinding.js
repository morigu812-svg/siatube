export function createMp4PairBinding({
  video, audio, videoUrl, audioUrl, createSyncPlayback, isCurrent,
  onEvent, getPercent, autoplay = true, onEnded = () => {}, initialTime = 0,
}) {
  let disposed = false, controller = null, finished = false;
  let audioStarted = false, lastAudioPosition = 0;
  let baseRate = Number(video.playbackRate) || 1;
  const cleanups = [];
  const valid = () => !disposed && isCurrent();
  const emit = (type, percent = getPercent()) => { if (valid()) onEvent(type,percent); };
  function listen(media,type,fn,capture=false) {
    media.addEventListener(type,fn,capture);
    cleanups.push(() => media.removeEventListener(type,fn,capture));
  }
  function bothPlaying() {
    const audioAtEnd = audio.ended && Number.isFinite(video.duration) && video.duration-video.currentTime <= 2;
    return !video.paused && !video.seeking && !video.ended && video.readyState >= 3 &&
      (audioAtEnd || (!audio.paused && !audio.seeking && audio.readyState >= 3));
  }
  function inspect() {
    if (!valid() || !controller) return;
    const position = Number(audio.currentTime) || 0;
    if (position > lastAudioPosition + 0.005 && !audio.paused && !audio.seeking) audioStarted = true;
    lastAudioPosition = position;
    const audible = audioStarted && !audio.paused && !audio.seeking && !audio.ended && audio.readyState >= 3;
    if (bothPlaying() || audible) emit("playing");
    else if (controller.wantsPlay) {
      if (video.seeking || audio.seeking || video.readyState < 3 || audio.readyState < 3 ||
          video.paused || audio.paused) emit("waiting");
    } else if (!autoplay && video.readyState >= 1 && audio.readyState >= 1) {
      emit("ready");
    }
  }
  for (const media of [video,audio]) {
    // Capture errors emitted by the media's single source as well.
    listen(media,"error",() => emit("error"),true);
    for (const type of ["loadedmetadata","progress","canplay","playing","timeupdate","seeked","waiting","stalled"]) {
      listen(media,type,() => {
        if (!valid()) return;
        if (media === audio && type === "playing") audioStarted = true;
        if (type === "loadedmetadata" || type === "progress") emit(type === "progress" ? "progress" : "metadata");
        inspect();
      });
    }
  }
  listen(audio,"ended",() => {
    if (!valid() || finished || !audio.ended) return;
    finished = true;
    onEnded();
  });
  listen(video,"ratechange",() => {
    if (!valid() || !controller) return;
    const rate = Number(video.playbackRate);
    if (rate > 0 && Math.abs(rate/baseRate-1) > 0.05) {
      baseRate=rate;controller.setPlaybackRate(rate);
    }
  });
  function dispose() {
    if (disposed) return;
    disposed = true;
    cleanups.forEach(fn => fn());
    controller?.dispose();
  }
  try {
    controller = createSyncPlayback({
      video,audio,videoSources:[{url:videoUrl}],audioSources:{url:audioUrl},
      playbackRate:baseRate,clockOwner:"mp4",initialTime,
      onPlaybackIntent(playing) { if (playing) finished = false; emit(playing ? "play" : "pause"); },
      onPlayError(error) {
        if (error?.name === "NotAllowedError") emit("manual");
        else if (error?.name !== "AbortError") emit("error");
      },
    });
    if (!controller) throw new Error("同期プレーヤーを初期化できませんでした");
  } catch (error) { dispose(); throw error; }
  return {
    play() { if (valid()) controller.play(); },
    dispose, inspect, bothPlaying,
    get wantsPlay() { return controller.wantsPlay; },
  };
}
