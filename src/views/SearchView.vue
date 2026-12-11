<template>
  <div class="search-results-page">
    <div class="search-kind-tabs" role="group" aria-label="動画の種類">
      <button type="button" class="search-kind-button" :class="{active:searchKind==='long'}" :aria-pressed="searchKind==='long'" @click="setSearchKind('long')">ロング</button>
      <button type="button" class="search-kind-button" :class="{active:searchKind==='short'}" :aria-pressed="searchKind==='short'" @click="setSearchKind('short')">ショート</button>
    </div>
    <KazuSkeleton v-if="loading || retrying" variant="grid" :count="6" label="検索結果を読み込んでいます" heading />
    <div v-if="error" class="error">
      {{ error }}
      <button @click="retry" class="retry-btn" :disabled="retrying">{{ retrying ? "再読み込み中…" : "再試行" }}</button>
    </div>
    <VideoList
      v-if="!loading && !error && videos.length"
      :key="searchSequence"
      :videos="videos"
      :title="`${searchKind === 'short' ? 'ショート' : 'ロング'}の検索結果: ${query}`"
      sequential-thumbnails
    />
    <div v-if="!loading && !error && !videos.length" class="no-results">
      {{ loadingMore ? "追加の検索結果を取得中…" : (searchKind === 'short' ? 'ショート' : 'ロング') + "動画が見つかりませんでした。" }}
    </div>
    <VideoList v-if="!loading && !error && searchKind === 'long' && otherResults.length"
      :key="'other-'+searchSequence" :videos="otherResults" title="チャンネル・再生リスト" sequential-thumbnails />
    <KazuSkeleton v-if="loadingMore && !loading && !error" variant="grid" :count="3" label="検索結果をさらに読み込んでいます" />
    <div v-if="!loading && !error && (continuationToken || loadMoreError)" class="load-more-row">
      <div>
        <button v-if="continuationToken" type="button" class="retry-btn" :disabled="loadingMore" @click="loadMore">{{ loadingMore ? "さらに読み込み中…" : "検索結果をさらに表示" }}</button>
        <p v-if="loadMoreError" class="error">{{ loadMoreError }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import VideoList from "@/components/video/VideoList.vue";
import { search as searchSiaTube } from "@/services/api/siatubeApi.js";
import { normalizeSearchItems } from "@/services/api/siatubeAdapters.js";
import { getCachedTrendData, applySharedTrendThumbnails } from "@/services/media/sharedTrendData.js";
import { kazuPreferWebp } from "@/services/media/thumbnailQuality.js";
import { createKazuSearchOptions } from "@/services/media/searchVideoKinds.js";
export default {
  ...createKazuSearchOptions(searchSiaTube,normalizeSearchItems,rows=>kazuPreferWebp(applySharedTrendThumbnails(rows,getCachedTrendData()))),
  components:{VideoList},
};
</script>

<style scoped>
.loading {
  padding: 1rem;
  text-align: center;
  font-weight: bold;
  color: var(--text-primary);
  background-color: var(--bg-primary);
}

.error {
  color: var(--accent-weak);
  padding: 1rem;
  text-align: center;
}

.retry-btn {
  margin-left: 1rem;
  padding: 0.3rem 0.8rem;
  background-color: var(--accent-color);
  color: var(--on-accent);
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.retry-btn:disabled {
  background-color: var(--border-color);
  cursor: not-allowed;
  color: var(--text-secondary);
}

.retry-btn:hover:not(:disabled) {
  background-color: var(--accent-dark);
  color: var(--on-accent);
}

.no-results {
  padding: 1rem;
  text-align: center;
  color: var(--text-secondary);
}

.load-more-row {
  display: flex;
  justify-content: center;
  padding: 0 1rem 1.5rem;
}
</style>
