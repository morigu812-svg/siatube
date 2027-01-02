<template>
  <section v-if="links" class="live-chat" aria-label="ライブチャット">
    <div class="chat-bar">
      <button type="button" :aria-expanded="open" @click="toggle">
        {{ open ? 'ライブチャットを閉じる' : 'ライブチャットを開く' }}
      </button>
      <button v-if="open" type="button" @click="switchMode">{{ textMode?'埋め込みに戻る':'テキスト表示' }}</button>
    </div>
    <template v-if="open">
      <template v-if="!textMode">
        <p>チャットが表示されない場合は「テキスト表示」を選んでください。</p>
        <iframe v-if="links.embed" :key="videoId" :src="links.embed"
          title="YouTube ライブチャット" referrerpolicy="strict-origin-when-cross-origin"></iframe>
      </template>
      <template v-else>
        <form v-if="!running" @submit.prevent="start">
          <p>公開チャットの読み取りには YouTube Data API v3 のキーが必要です。キーはGoogleへの取得リクエストにだけ使用し、保存しません。</p>
          <input v-model.trim="keyInput" aria-label="YouTube Data API キー" type="password" autocomplete="off" placeholder="APIキー" required />
          <button type="submit" :disabled="!keyInput">読み込む</button>
        </form>
        <p role="status">{{ status }}</p>
        <div v-if="rows.length" ref="list" class="messages" role="log" aria-label="公開チャット">
          <div v-for="row in rows" :key="row.id"><strong>{{ row.name }}</strong> {{ row.text }}</div>
        </div>
      </template>
    </template>
  </section>
</template>
<script setup>
import {computed,ref,watch,onBeforeUnmount,nextTick} from 'vue';
import {liveChatLinks,liveNow,readLiveChat} from '@/services/media/liveChat.js';
const props=defineProps({videoId:String,video:Object});
const links=computed(()=>liveChatLinks(props.videoId,window.location.hostname));
const live=computed(()=>liveNow(props.video));
const open=ref(false),touched=ref(false),textMode=ref(false),running=ref(false);
const keyInput=ref(''),rows=ref([]),list=ref(null),status=ref('');
let request;
function stop(){
  request?.abort();request=null;running.value=false;keyInput.value='';rows.value=[];status.value='';
}
function toggle(){touched.value=true;open.value=!open.value;if(!open.value)stop()}
function switchMode(){stop();textMode.value=!textMode.value}
watch(live,value=>{if(!touched.value){open.value=value;if(!value)stop()}},{immediate:true});
onBeforeUnmount(stop);
async function start(){
  if(running.value||!keyInput.value)return;
  const key=keyInput.value;stop();
  const controller=request=new AbortController();
  running.value=true;status.value='チャットを取得中…';
  try{
    await readLiveChat(props.videoId,key,controller.signal,items=>{
      const el=list.value,follow=!el||el.scrollHeight-el.scrollTop-el.clientHeight<50;
      rows.value=items;status.value=items.length?'更新中':'メッセージを待っています';
      if(follow)nextTick(()=>{if(list.value)list.value.scrollTop=list.value.scrollHeight});
    });
    if(!controller.signal.aborted)status.value='チャットの更新が終了しました。';
  }catch(e){if(!controller.signal.aborted)status.value=e.message}
  finally{if(request===controller)running.value=false}
}
</script>
<style scoped>
.live-chat{width:100%;min-width:0;margin:8px 0;color:var(--text-primary);font-size:14px}
.chat-bar,.live-chat form{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}
.live-chat button,.live-chat input{font:inherit;color:inherit;border:1px solid var(--border-color,#8886);background:var(--bg-secondary);border-radius:24px;padding:10px 15px}
.live-chat button{font-weight:600;cursor:pointer;min-height:44px}
.live-chat input{min-width:0;flex:1;font-size:16px}
.live-chat p{color:var(--text-secondary);font-size:13px;margin:8px 0}
.live-chat iframe,.messages{display:block;width:100%;height:clamp(280px,45vh,540px);border:0;border-radius:12px}
.messages{overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;background:var(--bg-secondary)}
.messages div{padding:7px 12px;line-height:1.5}
.messages strong{margin-right:6px;color:var(--text-secondary)}
</style>
