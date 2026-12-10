<template>
  <div style="position:relative;aspect-ratio:16/9;background:#000;color:#fff;display:grid;place-items:center;overflow:hidden">
    <PlayerLoading v-if="state.phase === 'request'">
      <span style="position:relative;z-index:2;color:#fff;font-size:15px;font-weight:600;text-align:center">MP4（360p）配信URLを取得中… {{ state.elapsed }}秒</span>
      <small style="color:#fff;text-align:center">サーバーの応答待ち・v2.2.28</small>
      <button type="button" style="pointer-events:auto;border:1px solid #ffffff70;background:#fff;color:#111;border-radius:8px;padding:7px 14px;font:inherit;cursor:pointer" @click="retry">取得し直す</button>
    </PlayerLoading>
    <div v-else-if="state.phase === 'error'" role="alert" style="padding:16px;text-align:center">
      <p>{{ state.error }}</p>
      <button type="button" style="pointer-events:auto;border:1px solid #ffffff70;background:#fff;color:#111;border-radius:8px;padding:7px 14px;font:inherit;cursor:pointer" @click="retry">再取得</button>
    </div>
    <template v-else-if="state.src">
      <video ref="player" :key="state.key" :data-mp4-key="state.key" :src="state.src" controls playsinline
        :autoplay="loadAutoplay()" :preload="loadAutoplay() ? 'auto' : 'metadata'"
        style="width:100%;height:100%;object-fit:contain"
        @loadedmetadata="metadataReady" @durationchange="mediaUpdate" @progress="mediaProgress"
        @loadeddata="mediaUpdate" @timeupdate="mediaUpdate" @canplay="mediaCanPlay"
        @playing="mediaPlaying" @waiting="mediaWaiting" @stalled="mediaStalled"
        @seeking="mediaWaiting" @seeked="mediaCanPlay" @pause="mediaPaused"
        @error="mediaError" @ended="ended" />
      <div v-if="state.phase === 'manual' || (!state.hasPlayed && state.phase !== 'ready')" style="position:absolute;inset:0;z-index:2;display:grid;place-items:center;pointer-events:none">
        <div role="status" style="display:grid;gap:8px;justify-items:center;padding:12px 20px;background:rgba(0,0,0,.75);color:#fff;border-radius:12px;font-size:14px;font-variant-numeric:tabular-nums">
          <span>{{ state.phase === 'manual' ? '再生ボタンを押してください' : state.percent === null ? 'MP4データを読み込み中…' : '読み込み ' + state.percent.toFixed(1) + '%' }}</span>
          <small v-if="state.phase !== 'manual'">候補 {{ state.index }}/{{ state.count }}・{{ state.elapsed }}秒</small>
          <progress v-if="state.phase !== 'manual'" max="100" :value="state.percent" aria-label="動画のバッファ済み割合" style="width:min(180px,45vw);height:6px;accent-color:#fff" />
          <button type="button" style="pointer-events:auto;border:1px solid #ffffff70;background:#fff;color:#111;border-radius:8px;padding:7px 14px;font:inherit;cursor:pointer" @click="playNow">再生する</button>
          <button type="button" style="pointer-events:auto;border:1px solid #ffffff70;background:#fff;color:#111;border-radius:8px;padding:7px 14px;font:inherit;cursor:pointer" @click="retry">再取得</button>
        </div>
      </div>
      <span v-else-if="state.percent !== null || state.phase === 'waiting'" style="position:absolute;top:10px;right:10px;z-index:3;padding:5px 10px;background:rgba(0,0,0,.65);color:#fff;border-radius:8px;font-size:12px;pointer-events:none;font-variant-numeric:tabular-nums">{{ state.phase === 'waiting' ? 'バッファリング中' : '読み込み' }}{{ state.percent === null ? '' : ' ' + state.percent.toFixed(1) + '%' }}</span>
    </template>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { getMp4BufferedPercent } from "@/utils/player/mp4BufferProgress.js";
import { createMp4PlaybackSession } from "@/utils/player/mp4PlaybackSession.js";
import PlayerLoading from "./PlayerLoading.vue";
import { getJson } from "@/services/api/siatubeApi.js";
import { selectMp4Download360Candidates } from "@/services/api/siatubeAdapters.js";
import { loadAutoplay } from "@/services/storage/settingsManager.js";
import { pushToAutoplayHistory, getAutoplayCandidateId } from "@/utils/player/autoplayManager.js";
const props = defineProps({ videoId: { type: String, required: true } });
const emit = defineEmits(["ended", "play-autoplay-candidate", "autoplay-no-suitable-video"]);
const state = ref({phase:"request", key:0, src:"", error:"", elapsed:0, percent:null, index:0, count:0, hasPlayed:false});
const player = ref(null);
const refresh = ref(0);
const session = createMp4PlaybackSession({
  fetchStream: (id, options) => getJson("/api/stream/" + encodeURIComponent(id), options),
  selectCandidates: selectMp4Download360Candidates,
  onChange: next => { state.value = next; },
});
watch([() => props.videoId, refresh], ([id], _previous, onCleanup) => {
  void session.start(id);
  const timer = setInterval(() => {
    observePlayback(player.value);
    session.tick();
  }, 500);
  onCleanup(() => { clearInterval(timer); session.cancel(); });
}, {immediate:true});
function retry() { refresh.value += 1; }
function current(event) {
  const element = event.currentTarget;
  return element === player.value && Number(element?.getAttribute("data-mp4-key")) === state.value.key;
}
function send(type, event) {
  if (!current(event)) return;
  session.event(state.value.key, type, getMp4BufferedPercent(event.currentTarget, true));
}
function mediaProgress(event) { send("progress",event); }
function observePlayback(element) {
  if (!element || Number(element.getAttribute("data-mp4-key")) !== state.value.key) return;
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
function mediaError(event) { send("error",event); }
function playNow() {
  const element = player.value, key = state.value.key;
  if (!element || !state.value.src) return;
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
  if (!current(event)) return;
  send("metadata",event);
  if (!loadAutoplay()) send("ready",event);
  else if (event.currentTarget.paused && state.value.phase === "media") playNow();
}
function mediaCanPlay(event) {
  if (!current(event)) return;
  if (state.value.phase === "manual") { mediaUpdate(event); return; }
  mediaReady(event);
}
function ended() {
  pushToAutoplayHistory(props.videoId);
  emit("ended");
  if (!loadAutoplay() || !window.__autoplayDurationFilter?.enabled) return;
  const id = getAutoplayCandidateId(props.videoId, {
    onNoSuitableVideo: () => emit("autoplay-no-suitable-video"),
  });
  if (id) emit("play-autoplay-candidate", { id });
}
</script>
