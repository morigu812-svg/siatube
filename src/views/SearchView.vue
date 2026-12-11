<script>
import { createVNode } from "vue";
import VideoList from "@/components/video/VideoList.vue";
import KazuSkeleton from "@/components/layout/KazuSkeleton.js";
import StreamPlayer from "@/components/player/StreamPlayer.vue";
import { loadDefaultPlayback } from "@/services/storage/settingsManager.js";
import { search as searchSiaTube } from "@/services/api/siatubeApi.js";
import { normalizeSearchItems } from "@/services/api/siatubeAdapters.js";
import { getCachedTrendData, applySharedTrendThumbnails } from "@/services/media/sharedTrendData.js";
import { kazuPreferWebp } from "@/services/media/thumbnailQuality.js";
import { createKazuSearchOptions, renderKazuFilteredSearch } from "@/services/media/searchVideoKinds.js";
export default {
  ...createKazuSearchOptions(searchSiaTube,normalizeSearchItems,rows=>kazuPreferWebp(applySharedTrendThumbnails(rows,getCachedTrendData())),loadDefaultPlayback),
  render(){return renderKazuFilteredSearch(createVNode,VideoList,KazuSkeleton,this,StreamPlayer)},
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
