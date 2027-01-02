<template>
  <span ref="host" class="kazu-channel-avatar" :aria-label="name + 'のアイコン'">
    <img v-if="image" :src="image" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" @error="onError" />
    <span v-else aria-hidden="true">{{ Array.from(name || '●')[0] }}</span>
  </span>
</template>
<script>
const iconCache=new Map(),pendingIcons=new Map();
function remember(id,url){
  if(!id||!url||url.length>100000)return;
  if(iconCache.size>=150)iconCache.delete(iconCache.keys().next().value);
  iconCache.set(id,url);
}
</script>
<script setup>
import { ref, watch, onBeforeUnmount } from 'vue';
import { channel } from '@/services/api/siatubeApi.js';
import { kazuChannelIcon } from '@/services/api/siatubeAdapters.js';
import { normalizeKazuImageSource } from '@/services/media/thumbnailDisplay.js';
const props=defineProps({src:String,id:String,name:String});
const host=ref(null),image=ref('');
let observer=null,release=null,attempted=false;
function stop(){observer?.disconnect();observer=null;release?.();release=null;}
async function resolve(){
  if(attempted||!/^UC[\w-]{22}$|^@[\w.-]{1,80}$/.test(props.id||''))return;
  attempted=true;
  const id=props.id;
  if(iconCache.has(id)){image.value=iconCache.get(id);return;}
  let entry=pendingIcons.get(id);
  if(!entry){
    const controller=new AbortController();
    entry={controller,count:0,promise:channel(id,{signal:controller.signal,retries:0,timeout:6000})
      .then(data=>kazuChannelIcon(data)||kazuChannelIcon(data?.metadata)||'')
      .finally(()=>{if(pendingIcons.get(id)===entry)pendingIcons.delete(id)})};
    pendingIcons.set(id,entry);
  }
  entry.count++;
  let live=true;
  release=()=>{if(!live)return;live=false;if(--entry.count===0&&pendingIcons.get(id)===entry){pendingIcons.delete(id);entry.controller.abort()}};
  try{const url=await entry.promise;if(live&&url){remember(id,url);image.value=url}}catch{}
}
function observe(){
  if(!host.value||image.value)return;
  observer?.disconnect();
  if(!globalThis.IntersectionObserver){void resolve();return;}
  observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer?.disconnect();void resolve();}},{rootMargin:'320px'});
  observer.observe(host.value);
}
function onError(){iconCache.delete(props.id);image.value='';observe();}
watch([()=>props.src,()=>props.id,host],()=>{stop();attempted=false;image.value=normalizeKazuImageSource(props.src||iconCache.get(props.id)||'');remember(props.id,image.value);observe();},{immediate:true,flush:'post'});
onBeforeUnmount(stop);
</script>
<style scoped>
.kazu-channel-avatar{display:inline-flex;flex-shrink:0;width:24px;height:24px;border-radius:50%;overflow:hidden;align-items:center;justify-content:center;background:var(--bg-secondary);color:var(--text-secondary)}
.kazu-channel-avatar img{width:100%;height:100%;object-fit:cover}
</style>
