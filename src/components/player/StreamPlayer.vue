<template>
  <div class="video-wrapper" ref="progressHost" @playing.capture="recordPlayback">
    <AmbientLight
      v-if="currentStreamType === '2' || (currentStreamType === '1' && ambientVideo)"
      :key="`${videoId}:${currentStreamType}`"
      :video="ambientVideo"
      :visibility-target="ambientVisibilityTarget"
      :thumbnail="currentStreamType === '2' ? videoThumbnail : ''"
    />
    <div :class="{ 'player-surface': currentStreamType === '1' || currentStreamType === '2' || currentStreamType === 'mp4' }">
      <StreamType1 v-if="currentStreamType === '1'" :videoId="videoId" :videoTitle="videoTitle" :shortsMode="shortsMode" :shortsPrefetch="shortsPrefetch" :sequencePlayback="sequencePlayback" @ambient-source="onEducationAmbientSource" @ended="onEnded" @play-autoplay-candidate="onPlayAutoplayCandidate" @autoplay-no-suitable-video="onAutoplayNoSuitableVideo" />
      <StreamType2 v-else-if="currentStreamType === '2'" :videoId="videoId" :videoTitle="videoTitle" :videoArtist="videoArtist" :videoThumbnail="videoThumbnail" :shortsPrefetch="shortsPrefetch" :sequencePlayback="sequencePlayback" @video-element="onVideoElement" @ended="onEnded" @play-autoplay-candidate="onPlayAutoplayCandidate" @autoplay-no-suitable-video="onAutoplayNoSuitableVideo" />
      <StreamType3 v-else-if="currentStreamType === '3'" :videoId="videoId" @ended="onEnded" />
      <StreamMp4 v-else-if="currentStreamType === 'mp4'" :videoId="videoId" :shortsPrefetch="shortsPrefetch" :sequencePlayback="sequencePlayback" @ended="onEnded" @play-autoplay-candidate="onPlayAutoplayCandidate" @autoplay-no-suitable-video="onAutoplayNoSuitableVideo" />
    </div>
    <PlaybackTools :key="currentStreamType" @repeat-change="repeatActive = $event" :host="progressHost" :videoId="videoId" :enabled="currentStreamType === '2' || currentStreamType === 'mp4'" />
  </div>
</template>

<script setup>
import { ensureHistoryEntry } from "@/services/storage/historyManager.js";
import { bindPlaybackProgress } from "@/services/storage/playbackProgress.js";
import { nextTick, ref, shallowRef, watch, onMounted, onBeforeUnmount } from "vue";
import { loadDefaultPlayback } from "@/services/storage/settingsManager.js";
import PlaybackTools from "./PlaybackTools.vue";
import AmbientLight from "./AmbientLight.vue";
import StreamType1 from "./StreamType1.vue";
import StreamType2 from "./StreamType2.vue";
import StreamType3 from "./StreamType3.vue";
import StreamMp4 from "./StreamMp4.vue";

// props
const props = defineProps({
  videoId: { type: String, required: true },
  videoTitle: { type: String, default: "" },
  videoArtist: { type: String, default: "" },
  videoThumbnail: { type: String, default: "" },
  streamType: { type: String, default: "" },
  shortsMode: { type: Boolean, default: false },
  sequencePlayback: { type: Boolean, default: false },
  shortsPrefetch: { type: Function, default: null }
});

const emit = defineEmits(["ended", "play-autoplay-candidate", "autoplay-no-suitable-video"]);

function getDefaultStreamType() {
  return ['1','2','3','mp4'].includes(props.streamType) ? props.streamType : loadDefaultPlayback();
}
function syncDefaultStreamType(event) {
  if (props.streamType) return;
  const mode=event?.detail?.mode;
  currentStreamType.value=['1','2','3','mp4'].includes(mode)?mode:getDefaultStreamType();
}
function syncStoredStreamType(event) {
  if(event.key==='defaultPlaybackMode'||event.key===null)syncDefaultStreamType();
}

const currentStreamType = ref(getDefaultStreamType());
const repeatActive=ref(false);
let recordedVideoId='';
function recordPlayback(){
  if(recordedVideoId===props.videoId)return;
  recordedVideoId=props.videoId;
  void ensureHistoryEntry({id:props.videoId,title:props.videoTitle==='情報なし'?'':props.videoTitle,authorName:props.videoArtist}).catch(()=>{recordedVideoId='';});
}
const progressHost = ref(null);
watch([() => props.videoId, progressHost, currentStreamType], ([id,host], previous, onCleanup) => {
  let cancelled=false,dispose;
  onCleanup(()=>{cancelled=true;dispose?.();});
  nextTick(()=>{if(!cancelled && host && id)dispose=bindPlaybackProgress(host,id);});
}, {flush:'pre'});
const ambientVideo = shallowRef(null);
const ambientVisibilityTarget = shallowRef(null);

function onEducationAmbientSource(source) {
  if (currentStreamType.value !== "1") return;
  ambientVideo.value = source?.video || null;
  ambientVisibilityTarget.value = source?.visibilityTarget || null;
}

function onVideoElement(video) {
  if (currentStreamType.value !== "2") return;
  ambientVideo.value = video;
  ambientVisibilityTarget.value = null;
}
console.log("[StreamPlayer] setup", {
  propStreamType: props.streamType,
  initial: currentStreamType.value,
});

function onEnded(payload) {
  if(repeatActive.value){
    const media=progressHost.value?.querySelectorAll('video,audio')||[];
    for(const item of media)try{item.currentTime=0;}catch{}
    const primary=media[0];primary?.play()?.catch(()=>{});
    return;
  }
  emit('ended', payload);
}

function onPlayAutoplayCandidate({ id }) {
  if(repeatActive.value)return;
  if (id) {
    emit('play-autoplay-candidate', { id });
  }
}

function onAutoplayNoSuitableVideo() {
  emit('autoplay-no-suitable-video');
}

onMounted(() => {
  window.addEventListener('kazu-playback-mode-changed',syncDefaultStreamType);
  window.addEventListener('storage',syncStoredStreamType);
  // マウント時に streamType prop が empty な場合、localStorage から読み込む
  if (!props.streamType) {
    const defaultType = getDefaultStreamType();
    currentStreamType.value = defaultType;
  }
  console.log("[StreamPlayer] mounted", {
    propStreamType: props.streamType,
    current: currentStreamType.value,
  });
});

onBeforeUnmount(()=>{
  window.removeEventListener('kazu-playback-mode-changed',syncDefaultStreamType);
  window.removeEventListener('storage',syncStoredStreamType);
});

watch(
  () => props.streamType,
  (newType) => {
    console.log("[StreamPlayer] props.streamType changed", { newType });
    currentStreamType.value = getDefaultStreamType();
  }
);

watch(currentStreamType, (val) => {
  repeatActive.value=false;
  ambientVideo.value = null;
  ambientVisibilityTarget.value = null;
  console.log("[StreamPlayer] currentStreamType changed", { val });
}, { flush: "sync" });
</script>

<style scoped>
.video-wrapper {
  position: relative;
  isolation: isolate;
}

.player-surface {
  overflow: hidden;
  border-radius: 12px;
  background: #000;
}

.video-container {
  position: relative;
  aspect-ratio: 16 / 9;
  background: #000;
  overflow: hidden;
}
.video-container iframe,
.video-container video,
.video-container audio {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.settings-box {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 20;
  background: rgba(0, 0, 0, 0.75);
  color: var(--on-accent);
  padding: 10px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
  transition: opacity 0.3s ease;
}

.selector {
  background: var(--ui-dark);
  color: var(--on-accent);
  border: 1px solid var(--border-color);
  padding: 4px 8px;
  border-radius: 6px;
  margin-left: 6px;
}

.reload-button {
  margin-top: 6px;
  padding: 6px 12px;
  font-size: 9px;
  background: var(--text-primary);
  color: var(--on-accent);
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  width: 50%;
}
.reload-button:hover {
  background: var(--text-secondary);
}

audio {
  display: none;
}

.full-screen-video video {
  width: 100vw;
  height: 100vh;
  object-fit: contain; 
}

.block-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.315);
  pointer-events: all;
}
</style>
