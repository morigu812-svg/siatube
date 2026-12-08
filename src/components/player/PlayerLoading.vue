<template>
  <div
    class="player-loading"
    :class="{ 'is-overlay': overlay }"
    role="status"
    aria-live="polite"
    aria-label="動画を読み込んでいます"
  >
    <div class="kazu-player-placeholder" aria-hidden="true">
      <span class="kazu-player-track"></span>
      <div class="kazu-player-controls">
        <span class="kazu-skeleton-shape"></span>
        <span class="kazu-skeleton-shape"></span>
        <span class="kazu-skeleton-shape kazu-player-time"></span>
        <span class="kazu-skeleton-shape"></span>
        <span class="kazu-skeleton-shape"></span>
      </div>
    </div>
    <div class="player-loading-content">
      <slot></slot>
    </div>
    <span class="visually-hidden">動画を読み込んでいます</span>
  </div>
</template>

<script setup>
defineProps({
  overlay: { type: Boolean, default: false },
});
</script>

<style scoped>
.player-loading {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: #000;
}

.player-loading.is-overlay {
  position: absolute;
  inset: 0;
  z-index: 25;
  aspect-ratio: auto;
}

.player-loading-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  margin: -1px;
  padding: 0;
  border: 0;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
}

</style>
