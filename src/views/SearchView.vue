<template>
  <div class="kazu-search-page">
    <!-- 通常読み込み中 -->
    <KazuSkeleton v-if="loading || retrying" variant="rows" :count="6" label="検索結果を読み込んでいます" heading />

    <!-- エラー表示 -->
    <div v-if="error" class="error">
      {{ error }}
      <button @click="retry" class="retry-btn" :disabled="retrying">
        {{ retrying ? "再読み込み中…" : "再試行" }}
      </button>
    </div>

    <!-- 成功時の動画リスト -->
    <VideoList
      v-if="!loading && !error && videos.length"
      :key="searchSequence"
      :videos="videos"
      :title="`検索結果: ${query}`"
      sequential-thumbnails
    />

    <KazuSkeleton v-if="loadingMore && !loading && !error" variant="rows" :count="3" label="検索結果をさらに読み込んでいます" />
    <!-- 検索結果なし -->
    <div v-if="!loading && !error && videos.length === 0" class="no-results">
      検索結果が見つかりませんでした。
    </div>

    <div v-if="!loading && !error && videos.length" class="load-more-row">
      <div>
        <button
          v-if="continuationToken"
          type="button"
          class="retry-btn"
          :disabled="loadingMore"
          @click="loadMore"
        >
          {{ loadingMore ? "さらに読み込み中…" : "検索結果をさらに表示" }}
        </button>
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

export default {
  components: { VideoList },
  props: {
    query: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      videos: [],
      loading: false,
      error: null,
      lastQuery: "",
      retrying: false,
      loadingMore: false,
      continuationToken: null,
      loadMoreError: null,
      searchSequence: 0,
      searchController: null,
    };
  },
  watch: {
    query: {
      immediate: true,
      handler(newQuery) {
        document.title = newQuery ? `${newQuery} - 検索` : "検索結果";
        if (newQuery) {
          this.lastQuery = newQuery;
          this.fetchSearchResults(newQuery);
        } else {
          this.searchSequence += 1;
          this.searchController?.abort();
          this.searchController=null;
          this.videos = [];
          this.continuationToken = null;
          this.loading = false;
          this.loadingMore = false;
          this.retrying = false;
          this.error = null;
          this.loadMoreError = null;
        }
      },
    },
  },
  beforeUnmount() { this.searchSequence++;this.searchController?.abort();this.searchController=null; },
  methods: {
    async fetchSearchResults(q, { append = false, token = null } = {}) {
      if (append && this.loadingMore) return;
      const sequence = append ? this.searchSequence : ++this.searchSequence;
      this.searchController?.abort();
      const controller=new AbortController();
      this.searchController=controller;
      // 通常の検索呼び出しか再試行かでフラグ設定
      if (append) this.loadingMore = true;
      else if (!this.retrying) this.loading = true;
      if (append) this.loadMoreError = null;
      else this.error = null;
      if (!append) {
        this.loadMoreError = null;
        this.videos = [];
        this.continuationToken = null;
      }

      try {
        const data = await searchSiaTube({ query: token ? "" : q, token }, {signal:controller.signal});
        if (sequence !== this.searchSequence) return;

        const cachedTrend = getCachedTrendData();
        const incoming = kazuPreferWebp(applySharedTrendThumbnails(normalizeSearchItems(data?.items), cachedTrend));
        if (append) {
          const seen = new Set(
            this.videos.map((item) => `${item.type}:${item.id}:${item.playlistId || ""}`)
          );
          this.videos.push(
            ...incoming.filter((item) => {
              const key = `${item.type}:${item.id}:${item.playlistId || ""}`;
              if (seen.has(key)) return false;
              seen.add(key);
              return true;
            })
          );
        } else {
          this.videos = incoming;
        }
        this.continuationToken = data?.continuationToken || null;
      } catch (e) {
        if(controller.signal.aborted || e?.name==="AbortError")return;
        console.warn("fetchSearchResults error:", e);
        if (sequence === this.searchSequence) {
          if (append) {
            this.loadMoreError = (e?.connectionFailure || [401,403,429].includes(e?.status))
              ? e.message
              : "検索結果の追加取得に失敗しました";
          } else {
            this.error = (e?.connectionFailure || [401,403,429].includes(e?.status))
              ? e.message
              : "検索APIの取得に失敗しました";
          }
          if (!append) this.videos = [];
        }
      } finally {
        if(this.searchController===controller)this.searchController=null;
        if (sequence === this.searchSequence) {
          this.loading = false;
          this.loadingMore = false;
          this.retrying = false;
        }
      }
    },
    loadMore() {
      if (!this.continuationToken || this.loadingMore) return;
      this.fetchSearchResults(this.lastQuery, {
        append: true,
        token: this.continuationToken,
      });
    },
    retry() {
      if (!this.lastQuery) return;
      this.retrying = true;
      this.fetchSearchResults(this.lastQuery);
    },
  },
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
