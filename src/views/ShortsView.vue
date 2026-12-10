<template>
  <section class="shorts-page" aria-label="ショート">
    <header class="shorts-heading">
      <h1>ショート</h1>
      <span v-if="items.length" aria-live="polite">{{ active + 1 }} / {{ items.length }}</span>
    </header>
    <div v-if="!items.length" class="shorts-empty" role="status">
      <KazuSkeleton v-if="loading" variant="menu" :count="3" label="ショートを読み込んでいます" />
      <template v-else>
        <p>{{ error || (exhausted ? "ショート動画が見つかりませんでした。" : "ショートの候補をさらに探せます。") }}</p>
        <button v-if="!exhausted" type="button" @click="loadMore">{{ error ? "再試行" : "さらに探す" }}</button>
        <router-link v-else to="/">ホームへ戻る</router-link>
      </template>
    </div>
    <div v-else ref="feed" class="shorts-feed" tabindex="0"
         aria-label="動画一覧。上下キー、または動画の横をスワイプして切り替え"
         @scroll.passive="onScroll" @keydown="onKey">
      <article v-for="(item, index) in items" :key="item.id" class="shorts-slide" :aria-label="item.title">
        <div class="shorts-card">
          <div class="shorts-stage">
            <iframe v-if="index === active && visible" :key="item.id"
              :src="playerUrl(item.id)" :title="item.title"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            <img v-else-if="index === active + 1" :src="thumbnailUrl(item.id)" alt="" decoding="async" />
            <div v-else class="shorts-placeholder" aria-hidden="true"></div>
          </div>
          <div class="shorts-controls">
            <button type="button" :disabled="index === 0" @click="go(index - 1)" aria-label="前のショート">↑</button>
            <button type="button" :disabled="index === items.length - 1 && (exhausted || loading)"
                @click="next(index)" aria-label="次のショート">↓</button>
            <a :href="'https://www.youtube.com/shorts/' + item.id" target="_blank" rel="noopener noreferrer" aria-label="YouTubeで開く">↗</a>
          </div>
          <div class="shorts-meta">
            <strong>{{ item.title }}</strong>
            <span>{{ item.channel }}<template v-if="item.views"> · {{ formatViews(item.views) }} 回視聴</template></span>
            <small>動画の横を上下にスワイプ · 初回はミュート再生</small>
          </div>
        </div>
      </article>
      <footer v-if="loading || error || exhausted || active >= items.length - 2" class="shorts-tail" aria-live="polite">
        <span v-if="loading">次のショートを取得中…</span>
        <template v-else-if="error"><span>{{ error }}</span><button type="button" @click="loadMore">再試行</button></template>
        <span v-else-if="exhausted">すべての候補を表示しました</span>
        <button v-else type="button" @click="loadMore">次のショートを取得</button>
      </footer>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onBeforeUnmount } from "vue";
import { search } from "@/services/api/siatubeApi.js";
import { rankShorts, advanceShortCursor } from "@/services/media/shortsFeed.js";

const queries = ["人気 ショート #shorts", "急上昇 ショート #shorts", "話題 ショート #shorts"];
const items = ref([]);
const active = ref(0);
const loading = ref(false);
const error = ref("");
const feed = ref(null);
const visible = ref(!document.hidden);
const cursor = ref({queryIndex:0, token:""});
const exhausted = computed(() => cursor.value.queryIndex >= queries.length);
const seen = new Set();
const usedTokens = new Set();
let controller = null;
let scrollTimer = null;
let disposed = false;

function playerUrl(id) {
  return "https://www.youtube.com/embed/" + encodeURIComponent(id)
    + "?autoplay=1&mute=1&playsinline=1&loop=1&playlist=" + encodeURIComponent(id);
}
function thumbnailUrl(id) {
  return "https://i.ytimg.com/vi/" + encodeURIComponent(id) + "/mqdefault.jpg";
}
function formatViews(views) { return new Intl.NumberFormat("ja-JP").format(Math.round(views)); }
async function loadMore() {
  if (disposed || loading.value || exhausted.value) return false;
  const position = {...cursor.value};
  const request = new AbortController();
  controller = request;
  loading.value = true; error.value = "";
  try {
    const data = await search({q: position.token ? "" : queries[position.queryIndex], token:position.token},
      {signal:request.signal, retries:0, timeout:15000});
    if (disposed || request.signal.aborted) return false;
    const next = rankShorts(data?.items, seen);
    next.forEach(item => seen.add(item.id));
    items.value.push(...next);
    cursor.value = advanceShortCursor(position, data?.continuationToken, usedTokens, queries.length);
    return next.length > 0;
  } catch(e) {
    if (!disposed && !request.signal.aborted) error.value = e?.status === 429
      ? "アクセスが集中しています。時間をおいて再試行してください。"
      : "ショートの取得に失敗しました。再試行してください。";
    return false;
  } finally {
    if (controller === request) {controller=null;loading.value=false;}
  }
}
function go(index) {
  const element = feed.value;
  if (!element || !items.value.length) return;
  const target = Math.max(0, Math.min(index, items.value.length - 1));
  const row = element.children[target];
  if (!row) return;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  element.scrollTo({top:row.offsetTop, behavior:reduced ? "instant" : "smooth"});
}
async function next(index) {
  if (index + 1 < items.value.length) return go(index + 1);
  if (await loadMore()) {await nextTick();go(index + 1);}
}
function settleScroll() {
  const element = feed.value;
  if (!element || !items.value.length) return;
  const index = Math.max(0, Math.min(items.value.length - 1, Math.round(element.scrollTop / Math.max(1,element.clientHeight))));
  const changed = active.value !== index;
  active.value = index;
  if (changed && index >= items.value.length - 2 && !error.value) void loadMore();
}
function onScroll() {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(settleScroll, 110);
}
function onKey(event) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target?.matches?.("button,a,input,textarea")) return;
  if (event.key === "ArrowDown" || event.key === "PageDown") {event.preventDefault();void next(active.value);}
  if (event.key === "ArrowUp" || event.key === "PageUp") {event.preventDefault();go(active.value - 1);}
}
function onVisibility() { visible.value = !document.hidden; }
onMounted(() => {
  document.title = "Kazu Tube for LINK BASE - ショート";
  document.addEventListener("visibilitychange",onVisibility);
  void loadMore();
});
onBeforeUnmount(() => {
  disposed=true;controller?.abort();clearTimeout(scrollTimer);
  document.removeEventListener("visibilitychange",onVisibility);
});
</script>

<style scoped>
.shorts-page {
  --shorts-height: calc(100dvh - var(--kg-header-height, var(--yt-header, 56px)) - var(--kg-dock-clearance, 0px));
  height:var(--shorts-height); min-height:260px; box-sizing:border-box; display:flex;
  flex-direction:column; min-width:0; color:var(--text-primary);
}
.shorts-heading {display:flex;align-items:center;justify-content:space-between;padding:8px 20px;flex:none}
.shorts-heading h1 {font-size:20px;margin:0}
.shorts-heading span {font-size:12px;color:var(--text-secondary)}
.shorts-feed {position:relative;flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scroll-snap-type:y mandatory;scrollbar-width:none;touch-action:pan-y}
.shorts-feed::-webkit-scrollbar {display:none}
.shorts-slide {height:100%;box-sizing:border-box;scroll-snap-align:start;scroll-snap-stop:always;display:flex;justify-content:center;align-items:center;padding:6px 12px 12px}
.shorts-card {width:min(100%,560px);height:100%;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) 54px;grid-template-rows:minmax(0,1fr) auto;gap:6px 10px;justify-items:center}
.shorts-stage {position:relative;width:auto;max-width:100%;height:100%;max-height:calc((100vw - 100px)*16/9);aspect-ratio:9/16;overflow:hidden;align-self:center;background:#000;border-radius:16px}
.shorts-stage iframe,.shorts-stage img,.shorts-placeholder {position:absolute;inset:0;width:100%;height:100%;border:0;object-fit:contain}
.shorts-placeholder {background:#101010}
.shorts-controls {display:flex;flex-direction:column;justify-content:center;gap:12px;width:100%;align-items:center}
.shorts-controls button,.shorts-controls a,.shorts-empty button,.shorts-tail button {background:var(--bg-secondary);color:var(--text-primary);border:1px solid var(--border-color);cursor:pointer;display:grid;place-items:center;border-radius:999px;text-decoration:none;min-width:44px;min-height:44px;font:inherit;padding:4px 9px}
.shorts-controls button:disabled {opacity:.35;cursor:default}
.shorts-controls button:focus-visible,.shorts-controls a:focus-visible,.shorts-feed:focus-visible {outline:2px solid var(--accent-color);outline-offset:-2px}
.shorts-meta {grid-column:1/-1;justify-self:stretch;display:grid;gap:3px;padding:4px 6px;overflow:hidden}
.shorts-meta strong {overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:14px}
.shorts-meta span,.shorts-meta small {font-size:12px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.shorts-empty {flex:1;display:grid;align-content:center;justify-items:center;padding:16px;text-align:center;gap:10px}
.shorts-tail {min-height:54px;scroll-snap-align:end;display:flex;align-items:center;justify-content:center;gap:8px;font-size:13px;padding:8px}
@media (max-width:789px) {.shorts-page {--shorts-height:calc(100dvh - var(--kg-header-height, var(--yt-header,64px)) - var(--kg-dock-clearance, calc(76px + env(safe-area-inset-bottom,0px))))}.shorts-heading{padding:6px 12px}.shorts-stage{border-radius:10px}.shorts-slide{padding-inline:6px}}
</style>
