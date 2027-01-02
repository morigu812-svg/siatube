<template>
  <section v-if="links" class="live-chat" aria-label="ライブチャット">
    <div class="chat-bar">
      <button type="button" :aria-expanded="open" @click="open=!open; touched=true">
        {{ open ? 'ライブチャットを閉じる' : 'ライブチャットを開く' }}
      </button>
      <a v-if="open || live" :href="links.watch" target="_blank" rel="noopener noreferrer">YouTubeで配信を開く ↗</a>
    </div>
    <template v-if="open">
      <p>配信中・プレミア公開中のみ利用できます。表示されない場合はYouTubeで配信を開いてください。</p>
      <iframe v-if="links.embed && (!mobile || tryEmbed)" :key="videoId" :src="links.embed"
        title="YouTube ライブチャット" referrerpolicy="strict-origin-when-cross-origin"></iframe>
      <div v-else-if="mobile">
        <p>モバイルではYouTubeの配信画面でチャットを確認できます。</p>
        <button v-if="links.embed" type="button" @click="tryEmbed=true">この画面でも表示を試す</button>
      </div>
    </template>
  </section>
</template>
<script setup>
import {computed,ref,watch} from 'vue';
import {liveChatLinks,liveNow} from '@/services/media/liveChat.js';
const props=defineProps({videoId:String,video:Object});
const links=computed(()=>liveChatLinks(props.videoId,window.location.hostname));
const live=computed(()=>liveNow(props.video));
const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
const open=ref(false),touched=ref(false),tryEmbed=ref(false);
watch(live,value=>{if(!touched.value)open.value=value},{immediate:true});
</script>
<style scoped>
.live-chat{width:100%;min-width:0;margin:8px 0;color:var(--text-primary);font-size:14px}
.chat-bar{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
.live-chat button{font:inherit;font-weight:600;color:inherit;border:1px solid var(--border-color,#8886);background:var(--bg-secondary);border-radius:24px;padding:9px 15px;cursor:pointer}
.live-chat a{color:inherit;text-decoration:underline}
.live-chat p{color:var(--text-secondary);font-size:13px;margin:8px 0}
.live-chat iframe{display:block;width:100%;height:clamp(320px,55vh,580px);border:0;border-radius:12px}
</style>
