<template>
  <div style="position:relative;aspect-ratio:16/9;background:#000;color:#fff;display:grid;place-items:center">
    <PlayerLoading v-if="loading">
      <span style="position:relative;z-index:2;color:#fff;font-size:15px;font-weight:600;text-align:center">MP4（360p）動画情報を取得中… {{ elapsedSeconds }}秒</span>
      <span style="position:relative;z-index:2;color:#fff;font-size:15px;font-weight:600;text-align:center;font-size:12px;font-weight:400">{{ stageDetail || '配信サーバーの応答待ち（進捗率は取得後に表示）' }}</span>
    </PlayerLoading>
    <div v-else-if="error" role="alert" style="padding:16px;text-align:center">
      <p>{{ error }}</p>
      <button type="button" @click="retry">再取得</button>
    </div>
    <template v-else-if="src">
      <video :key="src" :src="src" controls playsinline
        :autoplay="loadAutoplay()" :preload="loadAutoplay() ? 'auto' : 'metadata'"
        style="width:100%;height:100%;object-fit:contain"
        @loadedmetadata="metadataReady" @durationchange="updateBuffer" @progress="mediaProgress"
        @loadeddata="mediaReady" @timeupdate="updateBuffer" @canplay="mediaReady"
        @playing="mediaReady" @waiting="mediaWaiting" @stalled="mediaStalled"
        @seeking="mediaWaiting" @seeked="mediaReady" @error="mediaError" @ended="ended" />
      <div v-if="buffering" style="position:absolute;inset:0;z-index:2;display:grid;place-items:center;pointer-events:none">
        <div role="status" style="display:grid;gap:8px;justify-items:center;padding:12px 20px;background:rgba(0,0,0,.75);color:#fff;border-radius:12px;font-size:14px;font-variant-numeric:tabular-nums">
          <span>{{ bufferedPercent === null ? '動画データを読み込み中…' : '読み込み ' + bufferedPercent.toFixed(1) + '%' }}</span>
          <small v-if="!initialReady">{{ elapsedSeconds }}秒</small>
          <progress max="100" :value="bufferedPercent" aria-label="動画のバッファ済み割合" style="width:min(180px,45vw);height:6px;accent-color:#fff" />
        </div>
      </div>
      <span v-else-if="bufferedPercent !== null" style="position:absolute;top:10px;right:10px;z-index:3;padding:5px 10px;background:rgba(0,0,0,.65);color:#fff;border-radius:8px;font-size:12px;pointer-events:none;font-variant-numeric:tabular-nums">読み込み {{ bufferedPercent.toFixed(1) }}%</span>
    </template>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { getMp4BufferedPercent } from "@/utils/player/mp4BufferProgress.js";
import PlayerLoading from "./PlayerLoading.vue";
import { stream as fetchStream, streamStatus as fetchStreamStatus, cancelStreamRequest } from "@/services/api/siatubeApi.js";
import { selectMp4Download360 } from "@/services/api/siatubeAdapters.js";
import { loadAutoplay } from "@/services/storage/settingsManager.js";
import { pushToAutoplayHistory, getAutoplayCandidateId } from "@/utils/player/autoplayManager.js";
const props = defineProps({ videoId: { type: String, required: true } });
const emit = defineEmits(["ended", "play-autoplay-candidate", "autoplay-no-suitable-video"]);
const src = ref("");
const error = ref("");
const loading = ref(true);
const refresh = ref(0);
const bufferedPercent = ref(null);
const buffering = ref(true);
const elapsedSeconds = ref(0);
const initialReady = ref(false);
const stageDetail = ref("");
let stopClock = () => {};
let mediaStartedAt = 0;
let lastMediaProgressAt = 0;
const API_DEADLINE = 120000;
const MEDIA_IDLE_DEADLINE = 90000;
const MEDIA_TOTAL_DEADLINE = 180000;

function currentMedia(event) {
  return !!src.value && event.currentTarget?.getAttribute("src") === src.value;
}
function updateBuffer(event) {
  if (!currentMedia(event)) return;
  const percent = getMp4BufferedPercent(event.currentTarget, true);
  if (percent !== null && (bufferedPercent.value === null || percent > bufferedPercent.value)) {
    lastMediaProgressAt = Date.now();
  }
  bufferedPercent.value = percent;
}
function metadataReady(event) {
  if (!currentMedia(event)) return;
  updateBuffer(event);
  lastMediaProgressAt = Date.now();
  if (!loadAutoplay() && event.currentTarget.paused) mediaReady(event);
}
function mediaProgress(event) {
  if (!currentMedia(event)) return;
  updateBuffer(event);
  // A real browser progress event also covers MP4s whose duration is not yet known.
  lastMediaProgressAt = Date.now();
}
function mediaReady(event) {
  if (!currentMedia(event)) return;
  updateBuffer(event);
  initialReady.value = true;
  buffering.value = false;
  stopClock();
}
function mediaWaiting(event) {
  if (!currentMedia(event)) return;
  updateBuffer(event);
  buffering.value = true;
}
function mediaStalled(event) {
  if (!currentMedia(event)) return;
  updateBuffer(event);
  if (!event.currentTarget.paused && event.currentTarget.readyState < 3) buffering.value = true;
}
function retry() { refresh.value += 1; }
function mediaError(event) {
  if (event && !currentMedia(event)) return;
  stopClock();
  src.value = "";
  error.value = "MP4（360p）を再生できませんでした。再取得してください。";
}
watch([() => props.videoId, refresh], async ([id, attempt], previous, onCleanup) => {
  const controller = new AbortController();
  const started = Date.now();
  let deadlineReached = false;
  let statusChecked = false;
  let statusController = null;
  let clock = null;
  const clearClock = () => {
    if (clock !== null) clearInterval(clock);
    clock = null;
    statusController?.abort();
  };
  stopClock = clearClock;
  onCleanup(() => { clearClock(); controller.abort(); });
  src.value = "";
  error.value = "";
  loading.value = true;
  bufferedPercent.value = null;
  buffering.value = true;
  initialReady.value = false;
  elapsedSeconds.value = 0;
  stageDetail.value = "";
  mediaStartedAt = 0;
  lastMediaProgressAt = 0;
  clock = setInterval(() => {
    if (controller.signal.aborted) return;
    const now = Date.now();
    elapsedSeconds.value = Math.floor((now - (mediaStartedAt || started)) / 1000);
    if (loading.value && now - started >= API_DEADLINE) {
      deadlineReached = true;
      error.value = "動画情報の取得が120秒を超えました。配信元の応答が遅れています。再取得してください。";
      loading.value = false;
      cancelStreamRequest(id);
      controller.abort();
      clearClock();
      return;
    }
    if (loading.value && !statusChecked && now - started >= 12000) {
      statusChecked = true;
      statusController = new AbortController();
      const statusSignal = statusController.signal;
      // The existing status endpoint reports queue state, not percent complete.
      Promise.resolve().then(() => fetchStreamStatus({retries:0, timeout:8000, signal:statusSignal})).then(data => {
        if (controller.signal.aborted || statusSignal.aborted || !loading.value) return;
        if (Array.isArray(data?.processing?.ids) && data.processing.ids.includes(id)) {
          stageDetail.value = "配信サーバーでこの動画を処理中（確認時点）";
        }
      }).catch(() => {});
    }
    if (mediaStartedAt && !initialReady.value &&
        (now - lastMediaProgressAt >= MEDIA_IDLE_DEADLINE || now - mediaStartedAt >= MEDIA_TOTAL_DEADLINE)) {
      src.value = "";
      error.value = "動画データの読み込みが完了しませんでした。配信元の応答を確認して再取得してください。";
      clearClock();
    }
  }, 1000);
  try {
    const data = await fetchStream(id, {
      forceRefresh: previous?.[0] === id && previous?.[1] !== attempt,
      retries: 0, timeout: 120000, signal: controller.signal,
    });
    if (controller.signal.aborted) return;
    const selected = selectMp4Download360(data);
    if (!selected) throw new Error("360pのMP4動画がありません。");
    statusController?.abort();
    mediaStartedAt = lastMediaProgressAt = Date.now();
    elapsedSeconds.value = 0;
    src.value = selected.url;
  } catch (err) {
    if (!controller.signal.aborted) {
      error.value = err?.code === "TIMEOUT"
        ? "動画情報の取得がタイムアウトしました。再取得してください。"
        : err?.message || "動画の取得に失敗しました。";
      clearClock();
    }
  } finally {
    if (!controller.signal.aborted || deadlineReached) loading.value = false;
  }
}, { immediate: true });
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
