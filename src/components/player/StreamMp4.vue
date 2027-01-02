<template>
  <div style="position:relative;aspect-ratio:16/9;background:#000;color:#fff;display:grid;place-items:center;overflow:hidden">
    <PlayerLoading v-if="state.phase === 'request'">
      <span style="position:relative;z-index:2;color:#fff;font-size:15px;font-weight:600;text-align:center">MP4（{{ quality === "auto" ? "自動" : quality }}）配信URLを取得中… {{ state.elapsed }}秒</span>
      <small style="color:#fff;text-align:center">{{ kazuMp4RequestLabel(state.requestPhase) }}・v2.2.108</small>
      <button type="button" style="pointer-events:auto;border:1px solid #ffffff70;background:#fff;color:#111;border-radius:8px;padding:7px 14px;font:inherit;cursor:pointer" @click="retry">取得し直す</button>
    </PlayerLoading>
    <div v-else-if="state.phase === 'error'" role="alert" style="padding:16px;text-align:center">
      <p>{{ state.error }}</p>
      <button type="button" style="pointer-events:auto;border:1px solid #ffffff70;background:#fff;color:#111;border-radius:8px;padding:7px 14px;font:inherit;cursor:pointer" @click="retry">再取得</button>
    </div>
    <template v-else-if="state.src">
      <video ref="player" :key="state.key" :data-mp4-key="state.key" :src="state.audioSrc ? undefined : state.src" controls playsinline
        :autoplay="!state.audioSrc && shouldAutoplay()" :preload="state.audioSrc || shouldAutoplay() ? 'auto' : 'metadata'"
        style="width:100%;height:100%;object-fit:contain"
        @loadedmetadata="metadataReady" @durationchange="mediaUpdate" @progress="mediaProgress"
        @loadeddata="mediaUpdate" @timeupdate="mediaUpdate" @canplay="mediaCanPlay"
        @playing="mediaPlaying" @waiting="mediaWaiting" @stalled="mediaStalled"
        @seeking="mediaWaiting" @seeked="mediaCanPlay" @pause="mediaPaused"
        @error="mediaError" @ended="ended" />
      <audio v-if="state.audioSrc" ref="audioPlayer" :key="`audio-${state.key}`" :data-mp4-key="state.key" preload="auto" style="display:none" aria-hidden="true" />
      <PlayerLoading v-if="state.phase !== 'manual' && !state.hasPlayed && state.phase !== 'ready'" overlay style="pointer-events:none">
        <small style="color:#fff">候補 {{ state.index }}/{{ state.count }}・{{ state.elapsed }}秒</small>
        <button type="button" style="pointer-events:auto;border:1px solid #ffffff70;background:#fff;color:#111;border-radius:8px;padding:7px 14px;font:inherit;cursor:pointer" @click="playNow">再生する</button>
        <button type="button" style="pointer-events:auto;border:1px solid #ffffff70;background:#fff;color:#111;border-radius:8px;padding:7px 14px;font:inherit;cursor:pointer" @click="retry">再取得</button>
      </PlayerLoading>
      <div v-else-if="state.phase === 'manual'" style="position:absolute;inset:0;z-index:2;display:grid;place-items:center;pointer-events:none">
        <div role="status" style="display:grid;gap:8px;justify-items:center;padding:12px 20px;background:rgba(0,0,0,.75);color:#fff;border-radius:12px;font-size:14px;font-variant-numeric:tabular-nums">
          <span>再生ボタンを押してください</span>
          <button type="button" style="pointer-events:auto;border:1px solid #ffffff70;background:#fff;color:#111;border-radius:8px;padding:7px 14px;font:inherit;cursor:pointer" @click="playNow">再生する</button>
          <button type="button" style="pointer-events:auto;border:1px solid #ffffff70;background:#fff;color:#111;border-radius:8px;padding:7px 14px;font:inherit;cursor:pointer" @click="retry">再取得</button>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { readPlaybackProgress, progressStart } from "@/services/storage/playbackProgress.js";
import { kazuReportError } from "@/services/diagnostics/errorReporter.js";
import { getMp4BufferedPercent } from "@/utils/player/mp4BufferProgress.js";
import { createMp4PlaybackSession } from "@/utils/player/mp4PlaybackSession.js";
import PlayerLoading from "./PlayerLoading.vue";
import { getJson } from "@/services/api/siatubeApi.js";
import { selectMp4PlaybackCandidates } from "@/services/api/siatubeAdapters.js";
import { createSyncPlayback } from "@/utils/player/syncPlayback.js";
import { createMp4PairBinding } from "@/utils/player/mp4PairBinding.js";
import { loadMp4Quality } from "@/services/storage/mp4Quality.js";
import { loadAutoplay } from "@/services/storage/settingsManager.js";
import { pushToAutoplayHistory, getAutoplayCandidateId } from "@/utils/player/autoplayManager.js";
function kazuMp4RequestLabel(phase) {
  return ({queued:"再生用の通信枠を待っています",cooldown:"配信元の通信制限による待機中",auth:"接続認証を確認中",fetching:"配信サーバーの応答待ち",retrying:"通信を再試行する準備中"})[phase] || "配信サーバーに接続中";
}
const props = defineProps({ videoId: { type: String, required: true }, sequencePlayback: { type: Boolean, default: false }, shortsPrefetch: { type: Function, default: null } });
const emit = defineEmits(["ended", "play-autoplay-candidate", "autoplay-no-suitable-video"]);
const shouldAutoplay = () => props.sequencePlayback || loadAutoplay();
const state = ref({phase:"request", key:0, src:"", audioSrc:"", error:"", elapsed:0, percent:null, index:0, count:0, hasPlayed:false});
const player = ref(null);
const audioPlayer = ref(null);
let pair = null, pairIdentity = null;
function disposePair() { const previous = pair; pair = null; pairIdentity = null; previous?.dispose(); }
const refresh = ref(0);
const quality = ref(loadMp4Quality());
const session = createMp4PlaybackSession({
  fetchStream: (id, options) => {const fetcher=(videoId,opts)=>getJson("/api/stream/"+encodeURIComponent(videoId),{...opts,disableProxy:true});return props.shortsPrefetch?props.shortsPrefetch("mp4",id,options,fetcher):fetcher(id,options)},
  selectCandidates: selectMp4PlaybackCandidates,
  onFailure: error => kazuReportError(error, {operation:"media", page:"watch"}),
  onChange: next => {
    if (next.key !== state.value.key || !next.src) disposePair();
    state.value = next;
  },
});
watch([() => props.videoId, refresh], ([id], _previous, onCleanup) => {
  quality.value = loadMp4Quality();
  void session.start(id, quality.value);
  const timer = setInterval(() => {
    if (state.value.audioSrc) pair?.inspect();
    else observePlayback(player.value);
    session.tick();
  }, 500);
  onCleanup(() => { clearInterval(timer); disposePair(); session.cancel(); });
}, {immediate:true});
watch([() => state.value.key, player, audioPlayer], ([key,video,audio]) => {
  if (!state.value.audioSrc || !video || !audio ||
      Number(video.getAttribute("data-mp4-key")) !== key ||
      Number(audio.getAttribute("data-mp4-key")) !== key) return;
  if (pair && pairIdentity?.key === key && pairIdentity.video === video && pairIdentity.audio === audio) return;
  disposePair();
  const isCurrent = () => state.value.key === key && !!state.value.audioSrc && player.value === video && audioPlayer.value === audio;
  const getPercent = () => {
    const v = getMp4BufferedPercent(video,true), a = getMp4BufferedPercent(audio,true);
    return v === null || a === null ? null : Math.min(v,a);
  };
  try {
    const binding = createMp4PairBinding({
      video,audio,videoUrl:state.value.src,audioUrl:state.value.audioSrc,createSyncPlayback,isCurrent,getPercent,
      initialTime:progressStart(readPlaybackProgress(props.videoId)),
      onEvent: (type,percent) => session.event(key,type,percent),autoplay:shouldAutoplay(),onEnded:()=>{if(isCurrent())finishPlayback();},
    });
    if (!isCurrent()) { binding.dispose(); return; }
    pair = binding;
    pairIdentity = {key,video,audio};
    if (shouldAutoplay()) binding.play();
    else binding.inspect();
  } catch {
    if (isCurrent()) session.event(key,"error");
  }
}, {flush:"post"});
function retry() { refresh.value += 1; }
function current(event) {
  const element = event.currentTarget;
  return element === player.value && Number(element?.getAttribute("data-mp4-key")) === state.value.key;
}
function send(type, event) {
  if (!current(event) || state.value.audioSrc) return;
  session.event(state.value.key, type, getMp4BufferedPercent(event.currentTarget, true));
}
function mediaProgress(event) { send("progress",event); }
function observePlayback(element) {
  if (state.value.audioSrc || !element || Number(element.getAttribute("data-mp4-key")) !== state.value.key) return;
  session.observe(state.value.key, element, getMp4BufferedPercent(element, true));
}
function mediaUpdate(event) {
  if (current(event)) observePlayback(event.currentTarget);
}
function mediaReady(event) { send("ready",event); }
function mediaPlaying(event) { send("playing",event); }
function mediaWaiting(event) {
  if (!current(event)) return;
  const element = event.currentTarget;
  if (!element.seeking && element.readyState >= 3) return;
  if (!element.paused || state.value.phase === "media") send("waiting",event);
}
function mediaStalled(event) {
  if (!current(event)) return;
  // "stalled" is a network event, not proof playback itself has stopped.
  observePlayback(event.currentTarget);
  if (!event.currentTarget.paused && event.currentTarget.readyState < 3) mediaWaiting(event);
}
function mediaPaused(event) {
  if (current(event) && event.currentTarget.readyState >= 2) send("pause",event);
}
function mediaError(event) { if (!current(event) || state.value.audioSrc) return; const code = Number(event.currentTarget?.error?.code); if (code === 1) return; send(({2:"media-network",3:"media-decode",4:"media-unsupported"})[code] || "error",event); }
function playNow() {
  const element = player.value, key = state.value.key;
  if (!element || !state.value.src) return;
  if (state.value.audioSrc) { pair?.play(); return; }
  session.event(key,"play",getMp4BufferedPercent(element,true));
  try {
    Promise.resolve(element.play()).catch(error => {
      if (player.value !== element || state.value.key !== key) return;
      if (error?.name === "NotAllowedError") {
        if (element.paused) session.event(key,"manual",getMp4BufferedPercent(element,true));
      }
      else if (error?.name !== "AbortError") session.event(key,"error");
    });
  } catch { session.event(key,"error"); }
}
function metadataReady(event) {
  if (!current(event) || state.value.audioSrc) return;
  send("metadata",event);
  if (!shouldAutoplay()) send("ready",event);
  else if (event.currentTarget.paused && state.value.phase === "media") playNow();
}
function mediaCanPlay(event) {
  if (!current(event)) return;
  if (state.value.phase === "manual") { mediaUpdate(event); return; }
  mediaReady(event);
}
function ended(event) {
  if (!current(event) || state.value.audioSrc) return;
  finishPlayback();
}
function finishPlayback() {
  pushToAutoplayHistory(props.videoId);
  emit("ended");
  if (!shouldAutoplay() || !window.__autoplayDurationFilter?.enabled) return;
  const id = getAutoplayCandidateId(props.videoId, {
    onNoSuitableVideo: () => emit("autoplay-no-suitable-video"),
  });
  if (id) emit("play-autoplay-candidate", { id });
}
</script>
