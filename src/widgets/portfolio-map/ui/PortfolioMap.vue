<template>
  <section id="map" class="portfolio-map" aria-labelledby="map-title">
    <AppContainer>
      <AppSectionHeader
        v-reveal
        index="01"
        eyebrow="Карта строек"
        description="Переключайтесь между орбитальной моделью и метро-схемой. Каждая станция — проект, за которым стоит энергия региона."
      >
        <template #title>
          <span id="map-title">Один атом. <span class="portfolio-map__accent">Два измерения</span> стройки.</span>
        </template>
        <template #actions>
          <div class="portfolio-map__mode" role="group" aria-label="Вид карты">
            <button
              v-for="option in MAP_MODE_OPTIONS"
              :key="option.id"
              type="button"
              class="portfolio-map__mode-button"
              :class="{ 'portfolio-map__mode-button--active': mode === option.id }"
              :aria-pressed="mode === option.id"
              :title="option.hint"
              @click="mode = option.id"
            >
              <AppIcon :name="option.icon" :width="17" :height="17" />
              {{ option.label }}
            </button>
          </div>
        </template>
      </AppSectionHeader>

      <div v-reveal class="portfolio-map__layout">
        <MapStage
          :mode="mode"
          :selected-id="projectStore.selectedProjectId"
          @select="projectStore.selectProject"
        />
        <ProjectPanel
          :project="projectStore.selectedProject"
          :meta="selectedMeta"
          @open="projectStore.openProjectModal"
        />
      </div>

      <p v-reveal class="portfolio-map__note">
        <AppIcon name="info" :width="16" :height="16" />
        {{ MAP_HINT }} Данные демонстрационные.
      </p>
    </AppContainer>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  PROJECT_STATUS_META,
  useProjectStore,
} from '@/entities/project';
import type { ProjectStatusMeta } from '@/entities/project';
import type { MapMode } from '@/shared/model/types';
import { AppContainer } from '@/shared/ui/AppContainer';
import { AppIcon } from '@/shared/ui/AppIcon';
import { AppSectionHeader } from '@/shared/ui/AppSectionHeader';
import { MAP_HINT, MAP_MODE_OPTIONS } from '../config/constants';
import MapStage from './components/MapStage.vue';
import ProjectPanel from './components/ProjectPanel.vue';

const mode = ref<MapMode>('atom');
const projectStore = useProjectStore();

const selectedMeta = computed<ProjectStatusMeta>(
  () => PROJECT_STATUS_META[projectStore.selectedProject.status],
);
</script>

<style scoped lang="scss">
.portfolio-map {
  position: relative;
  padding: clamp(72px, 9vw, 128px) 0 clamp(56px, 7vw, 96px);
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 8%;
    left: 50%;
    width: min(1100px, 90vw);
    height: 620px;
    background: radial-gradient(closest-side, $color-blue-16, transparent 72%);
    transform: translateX(-50%);
    pointer-events: none;
  }
}

.portfolio-map__accent {
  @include gradient-text;
}

.portfolio-map__layout {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.72fr) minmax(340px, 1fr);
  gap: $spacing-lg;
  align-items: stretch;
}

.portfolio-map__note {
  @include inline-flex(row, flex-start, flex-start, nowrap, 8px);

  margin-top: 18px;
  font-size: $font-size-xs;
  line-height: 1.5;
  color: $color-text-soft;

  svg {
    flex: none;
    margin-top: 1px;
    color: $color-accent-strong;
  }
}

.portfolio-map__mode {
  @include inline-flex(row, flex-start, center, nowrap, 4px);

  padding: 4px;
  background: $color-white-04;
  border: 1px solid $color-border;
  border-radius: $radius-pill;
  backdrop-filter: blur(12px);
}

.portfolio-map__mode-button {
  @include inline-flex(row, center, center, nowrap, 7px);
  @include touch-target(40px);
  @include transition((background-color, color, box-shadow, border-color), $duration-base, $ease-standard);

  padding: 0 16px;
  font-size: $font-size-sm;
  font-weight: $font-weight-bold;
  line-height: 1;
  color: $color-text-muted;
  border: 1px solid transparent;
  border-radius: $radius-pill;

  &:focus-visible {
    @include focus-ring;
  }

  @include hover-only {
    &:hover {
      color: $color-text-primary;
      background: $color-white-06;
    }
  }
}

.portfolio-map__mode-button--active {
  color: $color-white;
  background: $gradient-primary;
  border-color: $color-white-16;
  box-shadow: 0 8px 22px $color-blue-24, inset 0 1px 0 $color-white-24;
}

@include media-max-xl {
  .portfolio-map__layout {
    grid-template-columns: minmax(0, 1.55fr) minmax(320px, 1fr);
  }
}

@include media-max-lg {
  .portfolio-map__layout {
    grid-template-columns: 1fr;
  }
}
</style>
