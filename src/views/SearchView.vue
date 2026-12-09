<template>
  <div>
    <p v-if="loading || retrying || loadingMore" role="status" aria-live="off" style="color:var(--text-secondary);font-size:12px;margin:8px;">
      通信中 {{ searchElapsed }}秒 / 30秒
      <button type="button" class="retry-btn" @click="cancelSearch()">中止</button>
    </p>
    <p style="color:var(--text-secondary);font-size:11px;text-align:right;margin:8px;">KazuTube v{{ appVersion }}</p>
    <!-- 通常読み込み中 -->
    <KazuSkeleton v-if="loading || retrying" variant="grid" :count="6" label="検索結果を読み込んでいます" heading />

    <!-- エラー表示 -->
    <div v-if="error" class="error">
      {{ error }}
      <button @click="retry" class="retry-btn" :disabled="retrying">
        {{ retrying ? "再読み込み中…" : "再試行" }}
      </button>
    </div>

    <!-- 成功時の動画リスト -->
    <p v-if="!loading && !error && searchTiming" style="color:var(--text-secondary);font-size:12px;text-align:right;padding:0 8px;margin:8px 0;">通信 {{ searchTiming.request }}秒・表示準備 {{ searchTiming.prepare }}秒</p>
    <VideoList
      v-if="!loading && !error && videos.length"
      :videos="videos"
      :title="`検索結果: ${query}`"
    />

    <KazuSkeleton v-if="loadingMore && !loading && !error" variant="grid" :count="3" label="検索結果をさらに読み込んでいます" />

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
import { APP_VERSION } from "@/config/version.js";
import VideoList from "@/components/video/VideoList.vue";
import { search as searchSiaTube } from "@/services/api/siatubeApi.js";
import { normalizeSearchItems } from "@/services/api/siatubeAdapters.js";

function searchErrorMessage(error, fallback) {
  if (error?.status === 429) {
    const seconds = Math.max(1, Math.ceil((error.retryAfterMs ?? 60000) / 1000));
    return "アクセスが集中しています。約" + seconds + "秒後に再試行してください。（HTTP 429）";
  }
  if (error?.code === "TIMEOUT") return "30秒以内に検索結果を取得できませんでした。通信状況を確認してから再試行してください。";
  if (error?.connectionFailure) return error.message;
  if (Number.isInteger(error?.status) && error.status >= 400 && error.status <= 599) {
    return fallback + "（HTTP " + error.status + "）";
  }
  return fallback;
}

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
      activeSearchKey: null,
      searchTiming: null,
      appVersion: APP_VERSION,
      searchElapsed: 0,
      searchController: null,
      searchDeadline: null,
      searchTicker: null,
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
          this.resetSearchActivity();
          this.searchTiming = null;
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
  beforeUnmount() {
    this.resetSearchActivity();
  },
  methods: {
    resetSearchActivity() {
      this.searchSequence += 1;
      clearTimeout(this.searchDeadline);
      clearInterval(this.searchTicker);
      this.searchDeadline = null;
      this.searchTicker = null;
      const controller = this.searchController;
      this.searchController = null;
      this.activeSearchKey = null;
      this.loading = false;
      this.loadingMore = false;
      this.retrying = false;
      controller?.abort();
    },
    cancelSearch(message = "検索を中止しました。") {
      const append = this.loadingMore;
      this.resetSearchActivity();
      if (append) this.loadMoreError = message;
      else this.error = message;
    },
    async fetchSearchResults(q, { append = false, token = null } = {}) {
      if (append && this.loadingMore) return;
      const requestKey = JSON.stringify([q, token, append]);
      if (this.activeSearchKey === requestKey) return;
      const wasRetrying = this.retrying;
      this.resetSearchActivity();
      const sequence = this.searchSequence;
      const controller = new AbortController();
      this.searchController = controller;
      this.activeSearchKey = requestKey;
      this.loadingMore = append;
      this.loading = !append;
      this.retrying = wasRetrying && !append;
      this.searchElapsed = 0;
      const startedAt = Date.now();
      this.searchTicker = setInterval(() => {
        if (sequence === this.searchSequence) {
          this.searchElapsed = Math.floor((Date.now() - startedAt) / 1000);
        }
      }, 1000);
      // Independent view deadline, including an API promise that never settles.
      this.searchDeadline = setTimeout(() => {
        if (sequence === this.searchSequence) {
          this.cancelSearch("30秒以内に応答がありませんでした。通信状況を確認して再試行してください。");
        }
      }, 30000);
      if (append) this.loadMoreError = null;
      else this.error = null;
      if (!append) {
        this.searchTiming = null;
        this.loadMoreError = null;
        this.videos = [];
        this.continuationToken = null;
      }

      try {
        const started = performance.now();
        const data = await searchSiaTube({ query: token ? "" : q, token }, { timeout: 30000, retries: 0, signal: controller.signal });
        if (sequence !== this.searchSequence) return;

        const received = performance.now();
        const incoming = normalizeSearchItems(data?.items);
        this.searchTiming = {
          request: ((received - started) / 1000).toFixed(2),
          prepare: ((performance.now() - received) / 1000).toFixed(2),
        };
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
        if (sequence !== this.searchSequence) return;
        console.warn("fetchSearchResults error:", e);
        if (sequence === this.searchSequence) {
          if (append) {
            this.loadMoreError = searchErrorMessage(e, "検索結果の追加取得に失敗しました");
          } else {
            this.error = searchErrorMessage(e, "検索APIの取得に失敗しました");
          }
          if (!append) this.videos = [];
        }
      } finally {
        if (sequence === this.searchSequence) {
          this.resetSearchActivity();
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
      if (!this.lastQuery || this.activeSearchKey !== null) return;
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
