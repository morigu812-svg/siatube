<template>
  <details class="playback-tools" v-if="enabled">
    <summary>再生ツール</summary>
    <div class="tools-row">
      <button type="button" @click="seek(-10)">10秒戻る</button><button type="button" @click="seek(10)">10秒進む</button>
      <button type="button" @click="restart">最初から再生</button>
      <label>速度 <select v-model.number="speed" @change="applySpeed"><option v-for="rate in [.25,.5,.75,1,1.25,1.5,1.75,2]" :value="rate">{{ rate }}倍</option></select></label>
      <label><input type="checkbox" v-model="repeat" @change="$emit('repeat-change',repeat)" />繰り返し</label>
      <button type="button" @click="markA">A地点</button><button type="button" @click="markB">B地点</button>
      <button type="button" v-if="a !== null" @click="a=b=null">区間リピート解除</button>
      <button type="button" @click="pip">小窓再生</button>
      <button type="button" @click="copyLink">再生位置のリンクをコピー</button>
      <label>字幕ファイル <input type="file" accept=".vtt,text/vtt" @change="captions" /></label>
    </div>
    <small role="status" aria-live="polite">{{ notice }}<span v-if="a !== null"> A: {{ Math.floor(a) }}秒<span v-if="b !== null">〜 B: {{ Math.floor(b) }}秒</span></span></small>
  </details>
</template>
<script setup>
import {ref,watch,onMounted,onBeforeUnmount} from 'vue';
const props=defineProps({host:Object,videoId:String,enabled:Boolean});
defineEmits(['repeat-change']);
const speed=ref(1),repeat=ref(false),a=ref(null),b=ref(null),notice=ref('');
let captionUrl='',timer;
const media=()=>props.host?.querySelector('video')||props.host?.querySelector('audio');
const all=()=>props.host?.querySelectorAll('video,audio')||[];
function seek(delta){const v=media();if(!v)return;const target=Math.max(0,Math.min(Number.isFinite(v.duration)?v.duration:Infinity,v.currentTime+delta));for(const m of all())try{m.currentTime=target;}catch{}}
function restart(){const v=media();if(v){seek(-v.currentTime);v.play()?.catch(()=>{});}}
function applySpeed(){for(const m of all())m.playbackRate=speed.value;}
function markA(){const v=media();if(v){a.value=v.currentTime;b.value=null;}}
function markB(){const v=media();if(v&&a.value!==null&&v.currentTime>a.value)b.value=v.currentTime;else notice.value='A地点より後でB地点を指定してください。';}
async function pip(){const v=media();try{if(document.pictureInPictureElement)await document.exitPictureInPicture();else if(v?.requestPictureInPicture)await v.requestPictureInPicture();else if(v?.webkitSupportsPresentationMode?.('picture-in-picture'))v.webkitSetPresentationMode('picture-in-picture');else throw Error();}catch{notice.value='この端末または再生状態では小窓再生を利用できません。';}}
async function copyLink(){try{await navigator.clipboard.writeText('https://www.youtube.com/watch?v='+encodeURIComponent(props.videoId)+'&t='+Math.floor(media()?.currentTime||0));notice.value='再生位置付きのリンクをコピーしました。';}catch{notice.value='リンクをコピーできませんでした。';}}
async function captions(event){const file=event.target.files?.[0],v=media();if(!file||!v)return;const text=await file.text();if(!text.replace(/^\uFEFF/,'').startsWith('WEBVTT')){notice.value='WebVTT形式の字幕を指定してください。';return;}if(captionUrl)URL.revokeObjectURL(captionUrl);props.host.querySelector('track[data-kazu-local]')?.remove();const track=document.createElement('track');track.dataset.kazuLocal='';track.kind='subtitles';track.label=file.name;track.default=true;track.src=captionUrl=URL.createObjectURL(new Blob([text],{type:'text/vtt'}));v.append(track);track.track.mode='showing';}
function key(event){if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey||event.target.closest('input,textarea,select,button,[contenteditable=true]')||!props.host?.contains(event.target))return;const v=media();if(!v)return;const k=event.key.toLowerCase();if(k==='j'||k==='arrowleft')seek(-10);else if(k==='l'||k==='arrowright')seek(10);else if(k==='k'||k===' '){v.paused?v.play()?.catch(()=>{}):v.pause();}else return;event.preventDefault();}
watch(()=>props.videoId,()=>{a.value=b.value=null;notice.value='';});
onMounted(()=>{document.addEventListener('keydown',key);timer=setInterval(()=>{const v=media();if(!v)return;if(v.seeking)return;if(b.value!==null&&v.currentTime>=b.value)seek(a.value-v.currentTime);},200);});
onBeforeUnmount(()=>{clearInterval(timer);document.removeEventListener('keydown',key);if(captionUrl)URL.revokeObjectURL(captionUrl);});
</script>
<style scoped>
.playback-tools{color:var(--text-primary);background:var(--bg-secondary);padding:8px 12px;border-radius:10px;margin-top:8px}.playback-tools summary{cursor:pointer}.tools-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:10px 0}.tools-row button,.tools-row select{color:inherit;background:var(--bg-primary);border:1px solid var(--border-color);border-radius:8px;padding:8px;min-height:40px;cursor:pointer}.tools-row input[type=file]{max-width:230px}
</style>
