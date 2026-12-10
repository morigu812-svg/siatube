<template>
  <div style="position:relative;aspect-ratio:16/9;background:#000;color:#fff;display:grid;place-items:center">
    <PlayerLoading v-if="loading">
      <span style="position:relative;z-index:2;color:#fff;font-size:15px;font-weight:600;text-align:center">MP4（360p）動画情報を取得中…</span>
    </PlayerLoading>
    <div v-else-if="error" role="alert" style="padding:16px;text-align:center">
      <p>{{ error }}</p>
      <button type="button" @click="retry">再取得</button>
    </div>
    <template v-else-if="src">
      <video :key="src" :src="src" controls playsinline
        :autoplay="loadAutoplay()" :preload="loadAutoplay() ? 'auto' : 'metadata'"
        style="width:100%;height:100%;object-fit:contain"
        @loadedmetadata="metadataReady" @durationchange="updateBuffer" @progress="updateBuffer"
        @loadeddata="updateBuffer" @timeupdate="updateBuffer" @canplay="mediaReady"
        @playing="mediaReady" @waiting="mediaWaiting" @stalled="mediaStalled"
        @seeking="mediaWaiting" @seeked="mediaReady" @error="mediaError" @ended="ended" />
      <div v-if="buffering" style="position:absolute;inset:0;z-index:2;display:grid;place-items:center;pointer-events:none">
        <div role="status" style="display:grid;gap:8px;justify-items:center;padding:12px 20px;background:rgba(0,0,0,.75);color:#fff;border-radius:12px;font-size:14px;font-variant-numeric:tabular-nums">
          <span>{{ bufferedPercent === null ? '動画を読み込み中…' : '読み込み ' + bufferedPercent + '%' }}</span>
          <progress max="100" :value="bufferedPercent" aria-label="動画のバッファ済み割合" style="width:min(180px,45vw);height:6px;accent-color:#fff" />
        </div>
      </div>
      <span v-else-if="bufferedPercent !== null" style="position:absolute;top:10px;right:10px;z-index:3;padding:5px 10px;background:rgba(0,0,0,.65);color:#fff;border-radius:8px;font-size:12px;pointer-events:none;font-variant-numeric:tabular-nums">読み込み {{ bufferedPercent }}%</span>
    </template>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { getMp4BufferedPercent } from "@/utils/player/mp4BufferProgress.js";
import PlayerLoading from "./PlayerLoading.vue";
import { stream as fetchStream } from "@/services/api/siatubeApi.js";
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
function updateBuffer(event) {
  bufferedPercent.value = getMp4BufferedPercent(event.currentTarget);
}
function metadataReady(event) {
  updateBuffer(event);
  if (!loadAutoplay() && event.currentTarget.paused) buffering.value = false;
}
function mediaReady(event) {
  updateBuffer(event);
  buffering.value = false;
}
function mediaWaiting(event) {
  updateBuffer(event);
  buffering.value = true;
}
function mediaStalled(event) {
  updateBuffer(event);
  if (!event.currentTarget.paused && event.currentTarget.readyState < 3) buffering.value = true;
}
function retry() { refresh.value += 1; }
function mediaError() {
  src.value = "";
  error.value = "MP4（360p）を再生できませんでした。再取得してください。";
}
watch([() => props.videoId, refresh], async ([id, attempt], previous, onCleanup) => {
  const controller = new AbortController();
  onCleanup(() => controller.abort());
  src.value = "";
  error.value = "";
  loading.value = true;
  bufferedPercent.value = null;
  buffering.value = true;
  try {
    const data = await fetchStream(id, {
      forceRefresh: previous?.[0] === id && previous?.[1] !== attempt,
      retries: 1, timeout: 30000, signal: controller.signal,
    });
    if (controller.signal.aborted) return;
    const selected = selectMp4Download360(data);
    if (!selected) throw new Error("360pのMP4動画がありません。");
    src.value = selected.url;
  } catch (err) {
    if (!controller.signal.aborted) error.value = err?.message || "動画の取得に失敗しました。";
  } finally {
    if (!controller.signal.aborted) loading.value = false;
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
