<template>
  <section>
    <h2 style="margin-inline-start: 7px; color: var(--text-primary);">{{ title }}</h2>
    <ul class="video-list">
      <li v-for="(video, index) in videos" :key="`${video.type}:${video.id}:${video.playlistId || ''}`" class="video-item">
        <!-- 動画 -->
        <template v-if="video.type !== 'channel'">
          <router-link :to="videoRoute(video)" class="thumbnail-link">
            <div
              class="thumbnail-wrapper"
              :data-duration="formatDuration(video.duration)"
            >
              <img
                v-if="canLoadThumbnail(index)"
                :src="thumbnailSource(video)"
                decoding="async"
                :loading="sequentialThumbnails ? 'eager' : 'lazy'"
                :alt="video.title"
                :class="{ 'kazu-ordered-thumbnail-pending': thumbnailPending(index) }"
                @load="onOrderedThumbnailLoad($event, index)"
                @error="onOrderedThumbnailError($event, video, index)"
              />

            </div>
          </router-link>

          <div class="info">
            <h3>
              <router-link
                :to="videoRoute(video)"
                class="title-link"
              >
                {{ video.title }}
              </router-link>
            </h3>
            <router-link
              :to="`/channel/${video.channelId}`"
              class="channel-link"
            >
              <div class="channel-info">
                <img 
                  :src="normalizeKazuImageSource(video.channelIcon)"
                  loading="lazy" decoding="async"
                  @load="onKazuThumbnailLoad"
                  :alt="video.channel + 'のアイコン'"
                  class="channel-icon"
                  @error="onChannelIconError"
                />
                {{ video.channel }}
              </div>
            </router-link>

            <p>
              {{ formatViewCount(video.viewCount) }}回視聴・
              {{ formatPublishedAt(video.publishedAt) }}
            </p>
          </div>
        </template>

        <!-- チャンネル -->
        <template v-else-if="video.type === 'channel'">
          <router-link :to="`/channel/${video.id}`" class="thumbnail-link">
            <div class="channel-thumbnail-wrapper">
              <img
                v-if="canLoadThumbnail(index)"
                :src="thumbnailSource(video)"
                decoding="async"
                :loading="sequentialThumbnails ? 'eager' : 'lazy'"
                :alt="video.channel || video.name + 'のアイコン'"
                class="channel-icon-large"
                :class="{ 'kazu-ordered-thumbnail-pending': thumbnailPending(index) }"
                @load="onOrderedThumbnailLoad($event, index)"
                @error="onOrderedThumbnailError($event, video, index)"
              />
              <span v-else class="kazu-ordered-channel-placeholder" aria-hidden="true"></span>
            </div>
          </router-link>

          <div class="info">
            <h2 class="channel-name">
              <router-link :to="`/channel/${video.id}`" class="title-link">
                {{ video.channel || video.name }}
              </router-link>
            </h2>

            <p class="subscriber-count">
              登録者数: {{ video.subscriberCount }}
            </p>
          </div>
        </template>

      </li>
    </ul>
  </section>
</template>

<script>
import { normalizeKazuImageSource, onKazuThumbnailLoad, restoreKazuThumbnail } from "@/services/media/thumbnailDisplay.js";
import { kazuJpegPlaceholder } from "@/services/media/thumbnailQuality.js";
import {
  formatDuration,
  formatPublishedAt,
  formatViewCount,
  getPrimaryThumbnail
} from "../../utils/formatters.js";

export default {
  props: {
    videos: {
      type: Array,
      required: true,
    },
    title: {
      type: String,
      default: "動画リスト",
    },
    sequentialThumbnails: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      thumbnailCursor: -1,
      thumbnailFinished: 0,
      thumbnailFailed: [],
      thumbnailFrame: null,
      thumbnailTimer: null,
    };
  },
  watch: {
    "videos.length"() { this.scheduleNextThumbnail(); },
  },
  mounted() { this.scheduleNextThumbnail(); },
  beforeUnmount() {
    if (this.thumbnailFrame !== null) cancelAnimationFrame(this.thumbnailFrame);
    clearTimeout(this.thumbnailTimer);
    this.thumbnailFrame = null;
    this.thumbnailTimer = null;
    this.thumbnailCursor = -1;
  },
  methods: {
    thumbnailSource(video) {
      const source = video.type === "channel" ? (video.channelIcon || video.icon || "")
        : (video.thumbnails?.standard?.url || video.thumbnails?.medium?.url || this.getPrimaryThumbnail(video.id));
      return this.normalizeKazuImageSource(source);
    },
    onOrderedThumbnailLoad(event, index) {
      if (this.sequentialThumbnails &&
          (this.thumbnailFailed.includes(index) ||
           (index !== this.thumbnailCursor && index >= this.thumbnailFinished))) return;
      const video = this.videos[index];
      if (video?.thumbnails?.standard?.kazuJpeg360 &&
          kazuJpegPlaceholder(event.target,video.videoId || video.id)) {
        this.onOrderedThumbnailError(event,video,index);
        return;
      }
      // Reveal a decoded image immediately without any re-encoding.
      this.finishThumbnail(index, true);
      this.onKazuThumbnailLoad(event);
    },
    canLoadThumbnail(index) {
      return !this.sequentialThumbnails ||
        (!this.thumbnailFailed.includes(index) &&
          (index < this.thumbnailFinished || index === this.thumbnailCursor));
    },
    thumbnailPending(index) {
      return this.sequentialThumbnails && index === this.thumbnailCursor;
    },
    scheduleNextThumbnail() {
      if (!this.sequentialThumbnails || this.thumbnailCursor !== -1 ||
          this.thumbnailFrame !== null || this.thumbnailFinished >= this.videos.length) return;
      // Vue mounts the text cards first. Give the browser a paint opportunity
      // before assigning the next image src, including embedded data URLs.
      this.thumbnailFrame = requestAnimationFrame(() => {
        this.thumbnailFrame = requestAnimationFrame(() => {
          this.thumbnailFrame = null;
          this.startNextThumbnail();
        });
      });
    },
    startNextThumbnail() {
      if (!this.sequentialThumbnails || this.thumbnailCursor !== -1 ||
          this.thumbnailFinished >= this.videos.length) return;
      const index = this.thumbnailFinished;
      this.thumbnailCursor = index;
      if (!this.thumbnailSource(this.videos[index])) {
        this.finishThumbnail(index, false);
        return;
      }
      // Advance after a stalled load, but keep the image mounted so a
      // late successful response can still appear instead of being discarded.
      this.thumbnailTimer = setTimeout(() => this.finishThumbnail(index, true), 8000);
    },
    finishThumbnail(index, success) {
      if (!this.sequentialThumbnails || index !== this.thumbnailCursor) return;
      clearTimeout(this.thumbnailTimer);
      this.thumbnailTimer = null;
      if (!success) this.thumbnailFailed.push(index);
      this.thumbnailFinished = index + 1;
      this.thumbnailCursor = -1;
      this.scheduleNextThumbnail();
    },
    onOrderedThumbnailError(event, video, index) {
      // A conversion may fail after the queue advanced; restore the valid original first.
      if (this.restoreKazuThumbnail(event)) return;
      if (this.sequentialThumbnails &&
          (this.thumbnailFailed.includes(index) ||
           (index !== this.thumbnailCursor && index >= this.thumbnailFinished))) return;
      // Try remaining supplied candidates in resolution order; never invent a new source.
      const candidates = video.thumbnails?.candidates;
      if (video.type !== "channel" && Array.isArray(candidates) && event.target?.dataset) {
        const sources = candidates.map(item => this.normalizeKazuImageSource(item.url)).filter(Boolean);
        const current = event.target.getAttribute("src");
        const currentIndex = sources.indexOf(current);
        const next = currentIndex >= 0 ? sources[currentIndex + 1] : "";
        if (next && next !== current) {
          event.target.src = next;
          return;
        }
      } else {
        const medium = video.thumbnails?.medium?.url;
        if (video.type !== "channel" && medium && event.target?.dataset &&
            !event.target.dataset.mediumFallback &&
            this.normalizeKazuImageSource(medium) !== event.target.getAttribute("src")) {
          event.target.dataset.mediumFallback = "true";
          event.target.src = this.normalizeKazuImageSource(medium);
          return;
        }
      }
      if (!this.sequentialThumbnails) {
        if (video.type === "channel") this.onChannelIconError(event);
        else this.onImageError(event, video.id);
        return;
      }
      const image = event.target;
      if (video.type !== "channel" && !image.dataset.error) {
        const fallback = this.getPrimaryThumbnail(video.id);
        if (fallback && fallback !== image.getAttribute("src")) {
          image.dataset.error = "true";
          image.src = fallback;
          return;
        }
      }
      if (index < this.thumbnailFinished) {
        this.thumbnailFailed.push(index);
      } else {
        this.finishThumbnail(index, false);
      }
    },
    normalizeKazuImageSource,
    onKazuThumbnailLoad,
    restoreKazuThumbnail,
    formatDuration,
    formatPublishedAt,
    formatViewCount,
    getPrimaryThumbnail,
    videoRoute(video) {
      const query = { v: video.id };
      if (video.type === "playlist" && video.playlistId) {
        query.list = video.playlistId;
      }
      return { path: "/watch", query };
    },
    onImageError(event, id) {
      if (!event.target.dataset.error) {
        event.target.src = getPrimaryThumbnail(id);
        event.target.dataset.error = true;
      }
    },
    onChannelIconError(event) {
      if (this.restoreKazuThumbnail(event)) return;
      event.target.style.display = "none";
    },
  },
};
</script>

<style scoped>
a,
.router-link,
.router-link-exact-active,
.channel-link,
.title-link,
.thumbnail-link {
  text-decoration: none;
}

html,
body {
  margin: 0;
  padding: 0;
  font-family: Meiryo, "メイリオ", sans-serif;
}

.title-link{
  color: var(--text-primary);
}

.video-list {
  list-style: none;
  padding: 10px;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.2rem;
}

.video-item {
  background: var(--bg-primary);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.15);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  max-width: 450px;
  border: 1px solid var(--border-color);
}

.video-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
}

.thumbnail-wrapper {
  position: relative;
  width: 100%;
  padding-top: 56.25%; /* 16:9 */
  background-color: var(--bg-secondary);
}

.thumbnail-wrapper img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.thumbnail-wrapper::after {
  content: attr(data-duration);
  position: absolute;
  bottom: 6px;
  right: 6px;
  background-color: rgba(0, 0, 0, 0.75);
  color: white;
  font-size: 0.8rem;
  padding: 3px 6px;
  border-radius: 3px;
  font-weight: bold;
  pointer-events: none;
  line-height: 1.4;
}

.channel-thumbnail-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1.2rem 0 0.5rem 0;
  background-color: transparent;
  padding-top: 40px;
}

.channel-icon-large {
  width: 110px;
  height: 110px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid var(--border-color);
}

.info {
  padding: 1rem;
}

.info h3 {
  font-size: 1.2rem;
  margin: 0 0 0.5rem;
  line-height: 1.4;
  color: var(--text-primary);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.info h3 a,
.channel-info a {
  color: var(--text-primary);
  text-decoration: none;
  transition: color 0.2s ease;
}

.info h3 a:hover,
.channel-info a:hover {
  color: var(--link-hover);
  text-decoration: underline;
}

.info p {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin: 0.3rem 0;
  line-height: 1.4;
}

/* 動画用チャンネル情報 */
.channel-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.3rem;
  color: var(--text-primary);
}

.channel-icon {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;
}

.subscriber-count {
  font-weight: bold;
  color: var(--text-primary);
  margin-top: 0.4rem;
}
.channel-link .channel-info {
  text-decoration: none;
}

.channel-link:hover .channel-info {
  text-decoration: underline;
  color: var(--link-hover);
}

@media (max-width: 789px) {
  .video-list { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
  .video-item { max-width: none; min-width: 0; box-shadow: none; }
  .info { padding: 12px; }
  .info h3 { font-size: 1rem; }
}
@media (max-width: 539px) {
  .video-list { grid-template-columns: minmax(0, 1fr); padding: 8px; }
}
@media (hover: none) {
  .video-item:hover { transform: none; box-shadow: none; }
}

</style>
