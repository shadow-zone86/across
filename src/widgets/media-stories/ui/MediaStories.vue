<template>
  <section id="media" class="media-stories" aria-labelledby="media-title">
    <TechTicker />

    <AppContainer>
      <AppSectionHeader
        v-reveal
        index="04"
        eyebrow="Медиасюжеты"
        description="Короткие зарисовки с площадок: металл, огонь, краны и свет. Без слов — только движение и масштаб."
      >
        <template #title>
          <span id="media-title">Стройка, которую <span class="media-stories__accent">видно</span>.</span>
        </template>
      </AppSectionHeader>

      <div v-reveal class="media-stories__layout">
        <button
          v-if="featured"
          type="button"
          class="media-stories__featured"
          :aria-label="`Смотреть сюжет: ${featured.title}`"
          @click="activeStory = featured"
        >
          <video
            class="media-stories__featured-video"
            autoplay
            muted
            loop
            playsinline
            preload="metadata"
            :poster="featured.poster"
            aria-hidden="true"
            tabindex="-1"
          >
            <source :src="featured.videoMp4" type="video/mp4">
            <source :src="featured.videoWebm" type="video/webm">
          </video>
          <span class="media-stories__shade" aria-hidden="true" />
          <span class="media-stories__play" aria-hidden="true">
            <AppIcon name="play" :width="22" :height="22" />
          </span>
          <span class="media-stories__featured-content">
            <span class="media-stories__badge">Главный сюжет</span>
            <span class="media-stories__featured-title">{{ featured.title }}</span>
            <span class="media-stories__featured-caption">{{ featured.caption }}</span>
          </span>
          <span class="media-stories__duration">{{ featured.duration }}</span>
        </button>

        <div class="media-stories__side">
          <button
            v-for="story in sideStories"
            :key="story.id"
            type="button"
            class="media-stories__card"
            :aria-label="`Смотреть сюжет: ${story.title}`"
            @click="activeStory = story"
          >
            <img
              class="media-stories__card-image"
              :src="story.poster"
              :alt="story.caption"
              width="800"
              height="450"
              loading="lazy"
              decoding="async"
            >
            <span class="media-stories__shade" aria-hidden="true" />
            <span class="media-stories__card-play" aria-hidden="true">
              <AppIcon name="play" :width="16" :height="16" />
            </span>
            <span class="media-stories__card-content">
              <span class="media-stories__card-title">{{ story.title }}</span>
              <span class="media-stories__card-caption">{{ story.caption }}</span>
            </span>
            <span class="media-stories__duration media-stories__duration--small">{{ story.duration }}</span>
          </button>
        </div>
      </div>

      <p v-reveal class="media-stories__credit">
        Видео: Mixkit · бесплатная лицензия. Ролики используются как иллюстрации к демо-стенду.
      </p>

      <VideoModal :story="activeStory" @close="activeStory = null" />
    </AppContainer>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import type { MediaStory } from '@/shared/model/interfaces';
import { AppContainer } from '@/shared/ui/AppContainer';
import { AppIcon } from '@/shared/ui/AppIcon';
import { AppSectionHeader } from '@/shared/ui/AppSectionHeader';
import { MEDIA_STORIES } from '../config/constants';
import TechTicker from './components/TechTicker.vue';
import VideoModal from './components/VideoModal.vue';

const activeStory = ref<MediaStory | null>(null);
const featured = computed<MediaStory | undefined>(
  () => MEDIA_STORIES.find((story) => story.featured),
);
const sideStories = computed<MediaStory[]>(
  () => MEDIA_STORIES.filter((story) => !story.featured),
);
</script>

<style scoped lang="scss">
.media-stories {
  position: relative;
  padding: clamp(56px, 7vw, 96px) 0 clamp(72px, 9vw, 120px);
  overflow: hidden;
}

.media-stories__accent {
  @include gradient-text;
}

.media-stories__layout {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(320px, 1fr);
  gap: $spacing-lg;
}

.media-stories__featured,
.media-stories__card {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  overflow: hidden;
  text-align: left;
  background: $color-bg-card;
  border: 1px solid $color-border;
  border-radius: $radius-xl;
  box-shadow: $shadow-card;
  cursor: pointer;
  isolation: isolate;

  &:focus-visible {
    @include focus-ring;
  }

  @include hover-only {
    &:hover {
      border-color: $color-border-accent;

      .media-stories__play,
      .media-stories__card-play {
        color: $color-bg-deep;
        background: $color-accent-strong;
        transform: scale(1.08);
      }

      .media-stories__card-image {
        transform: scale(1.06);
      }
    }
  }
}

.media-stories__featured {
  min-height: 460px;
}

.media-stories__featured-video {
  @include overlay(0);

  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.95) contrast(1.05);
}

.media-stories__shade {
  @include overlay(1);

  background:
    linear-gradient(180deg, $color-bg-deep-60 0%, transparent 35%, transparent 48%, $color-bg-deep-80 100%),
    linear-gradient(110deg, $color-navy-70 0%, transparent 58%);
  pointer-events: none;
}

.media-stories__play,
.media-stories__card-play {
  @include flex-center(row, 0);
  @include transition((background-color, color, transform, box-shadow), $duration-base, $ease-standard);

  position: absolute;
  z-index: 3;
  color: $color-white;
  background: $color-accent-08;
  border: 1px solid $color-border-accent;
  border-radius: $radius-round;
  backdrop-filter: blur(12px);
}

.media-stories__play {
  top: 22px;
  left: 22px;
  width: 58px;
  height: 58px;
  padding-left: 3px;
}

.media-stories__featured-content {
  @include flex-col(flex-start, flex-end, 8px);

  position: absolute;
  right: 26px;
  bottom: 24px;
  left: 26px;
  z-index: 2;
}

.media-stories__badge {
  padding: 6px 10px;
  font-size: $font-size-2xs;
  font-weight: $font-weight-bold;
  letter-spacing: 0.1em;
  color: $color-accent-soft;
  text-transform: uppercase;
  background: $color-glass;
  border: 1px solid $color-border-accent;
  border-radius: $radius-pill;
  backdrop-filter: blur(10px);
}

.media-stories__featured-title {
  max-width: 560px;
  font-size: clamp(1.8rem, 3.4vw, 2.9rem);
  font-weight: $font-weight-bold;
  line-height: 1.05;
  color: $color-text-primary;
}

.media-stories__featured-caption {
  max-width: 520px;
  font-size: $font-size-md;
  line-height: 1.45;
  color: $color-text;
}

.media-stories__duration {
  position: absolute;
  top: 24px;
  right: 24px;
  z-index: 3;
  padding: 6px 10px;
  font-size: $font-size-2xs;
  font-weight: $font-weight-bold;
  letter-spacing: 0.06em;
  color: $color-text-primary;
  background: $color-glass-strong;
  border: 1px solid $color-border;
  border-radius: $radius-pill;
  backdrop-filter: blur(10px);
}

.media-stories__duration--small {
  top: 14px;
  right: 14px;
}

.media-stories__side {
  @include flex-col(stretch, space-between, $spacing-lg);
}

.media-stories__card {
  flex: 1;
  min-height: 214px;
}

.media-stories__card-image {
  @include overlay(0);

  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.95) contrast(1.05);
  transition: transform 900ms $ease-standard;
}

.media-stories__card-play {
  top: 16px;
  left: 16px;
  width: 42px;
  height: 42px;
  padding-left: 2px;
}

.media-stories__card-content {
  @include flex-col(flex-start, flex-end, 4px);

  position: absolute;
  right: 18px;
  bottom: 16px;
  left: 18px;
  z-index: 2;
}

.media-stories__card-title {
  font-size: $font-size-lg;
  font-weight: $font-weight-bold;
  line-height: 1.2;
  color: $color-text-primary;
}

.media-stories__card-caption {
  display: -webkit-box;
  overflow: hidden;
  font-size: $font-size-xs;
  line-height: 1.45;
  color: $color-text-muted;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}

.media-stories__credit {
  margin-top: 18px;
  font-size: $font-size-xs;
  color: $color-text-soft;
}

@include media-max-lg {
  .media-stories__layout {
    grid-template-columns: 1fr;
  }

  .media-stories__featured {
    min-height: 400px;
  }

  .media-stories__side {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .media-stories__card {
    min-height: 240px;
  }
}

@include media-max-sm {
  .media-stories__featured {
    min-height: 360px;
  }

  .media-stories__side {
    grid-template-columns: 1fr;
  }

  .media-stories__card {
    min-height: 220px;
  }
}

@include motion-reduce {
  .media-stories__featured-video {
    display: none;
  }

  .media-stories__featured {
    background: $color-bg-card url('/media/posters/welding.webp') center / cover no-repeat;
  }
}
</style>
