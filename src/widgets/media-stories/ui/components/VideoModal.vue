<template>
  <AppModal :open="Boolean(story)" :label="modalLabel" @close="emit('close')">
    <div v-if="story" class="video-modal">
      <video
        class="video-modal__video"
        controls
        autoplay
        playsinline
        preload="metadata"
        :poster="story.poster"
      >
        <source :src="story.videoMp4" type="video/mp4">
        <source :src="story.videoWebm" type="video/webm">
      </video>
      <div class="video-modal__meta">
        <div>
          <p class="video-modal__title">{{ story.title }}</p>
          <p class="video-modal__caption">{{ story.caption }}</p>
        </div>
        <span class="video-modal__source">Видео: {{ story.source }}</span>
      </div>
    </div>
  </AppModal>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { MediaStory } from '@/shared/model/interfaces';
import { AppModal } from '@/shared/ui/AppModal';

interface Props {
  story: MediaStory | null
}

interface Emits {
  close: []
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const modalLabel = computed<string>(() => (
  props.story ? `Видеосюжет: ${props.story.title}` : 'Видеосюжет'
));
</script>

<style scoped lang="scss">
.video-modal {
  background: $color-bg-deep;
}

.video-modal__video {
  width: 100%;
  aspect-ratio: 16 / 9;
  max-height: 76vh;
  background: $color-bg-deep;
  object-fit: contain;
}

.video-modal__meta {
  @include flex-between(center, $spacing-lg);

  flex-wrap: wrap;
  padding: 18px 24px 20px;
  background: $color-bg-elevated;
  border-top: 1px solid $color-border;
}

.video-modal__title {
  font-size: $font-size-lg;
  font-weight: $font-weight-bold;
  line-height: 1.25;
  color: $color-text-primary;
}

.video-modal__caption {
  margin-top: 4px;
  font-size: $font-size-sm;
  line-height: 1.45;
  color: $color-text-muted;
}

.video-modal__source {
  font-size: $font-size-xs;
  color: $color-text-soft;
  white-space: nowrap;
}
</style>
