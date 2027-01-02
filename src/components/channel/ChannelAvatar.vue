<template>
  <span ref="host" class="kazu-channel-avatar" :aria-label="name + 'のアイコン'">
    <img v-if="image" :src="image" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" @error="onError" />
    <span v-else aria-hidden="true">{{ Array.from(name || '●')[0] }}</span>
  </span>
</template>
<script setup>
import { ref, watch, onBeforeUnmount } from 'vue';
import { channel } from '@/services/api/siatubeApi.js';
import { kazuChannelIcon } from '@/services/api/siatubeAdapters.js';
import { normalizeKazuImageSource } from '@/services/media/thumbnailDisplay.js';
const props=defineProps({src:String,id:String,name:String});
const host=ref(null),image=ref('');
let observer=null,controller=null,attempted=false;
function stop(){observer?.disconnect();observer=null;controller?.abort();controller=null;}
async function resolve(){
  if(attempted||!/^UC[\w-]{22}$|^@[\w.-]{1,80}$/.test(props.id||''))return;
  attempted=true;const request=controller=new AbortController();
  try{const data=await channel(props.id,{signal:request.signal,retries:0,timeout:6000});if(!request.signal.aborted)image.value=kazuChannelIcon(data)||kazuChannelIcon(data?.metadata)||normalizeKazuImageSource(data?.avatar)||'';}catch{}
}
function observe(){
  if(!host.value||image.value)return;
  observer?.disconnect();
  if(!globalThis.IntersectionObserver){void resolve();return;}
  observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();void resolve();}},{rootMargin:'80px'});
  observer.observe(host.value);
}
function onError(){image.value='';observe();}
watch([()=>props.src,()=>props.id,host],()=>{stop();attempted=false;image.value=normalizeKazuImageSource(props.src||'');observe();},{immediate:true,flush:'post'});
onBeforeUnmount(stop);
</script>
<style scoped>
.kazu-channel-avatar{display:inline-flex;flex-shrink:0;width:24px;height:24px;border-radius:50%;overflow:hidden;align-items:center;justify-content:center;background:var(--bg-secondary);color:var(--text-secondary)}
.kazu-channel-avatar img{width:100%;height:100%;object-fit:cover}
</style>
