<template>
  <div style="aspect-ratio:16/9;background:#000;color:#fff;display:grid;place-items:center">
    <PlayerLoading v-if="loading" />
    <div v-else-if="error" role="alert" style="padding:16px;text-align:center">
      <p>{{ error }}</p>
      <button type="button" @click="retry">再取得</button>
    </div>
    <video v-else-if="src" :key="src" :src="src" controls playsinline
      :autoplay="loadAutoplay()" preload="metadata"
      style="width:100%;height:100%;object-fit:contain"
      @error="mediaError" @ended="ended" />
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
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
