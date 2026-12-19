<template>
  <article class="project-card">
    <div class="project-card__media">
      <img
        class="project-card__image"
        :src="project.image"
        :alt="project.imageAlt"
        width="800"
        height="500"
        loading="lazy"
        decoding="async"
      >
      <span class="project-card__shade" aria-hidden="true" />
      <ProjectStatusBadge class="project-card__status" :status="project.status" size="sm" />
      <span class="project-card__code" aria-hidden="true">{{ project.countryCode }}</span>
    </div>

    <div class="project-card__body">
      <p class="project-card__location">
        <AppIcon name="pin" :width="14" :height="14" />
        {{ project.country }} · {{ project.city }}
      </p>
      <h3 class="project-card__title">{{ project.name }}</h3>
      <p class="project-card__description">{{ project.description }}</p>

      <dl class="project-card__metrics">
        <div class="project-card__metric">
          <dt class="project-card__metric-label">Мощность</dt>
          <dd class="project-card__metric-value">{{ formatPowerMw(project.capacityMw) }}</dd>
        </div>
        <div class="project-card__metric">
          <dt class="project-card__metric-label">Состав</dt>
          <dd class="project-card__metric-value">{{ formatBlocksCount(project.blocks) }}</dd>
        </div>
      </dl>

      <div class="project-card__footer">
        <ProjectProgress
          class="project-card__progress"
          :value="project.progress"
          :color="statusMeta.color"
          :label="progressLabel"
          :aria-label="`Готовность проекта ${project.name}`"
          size="sm"
        />
        <span class="project-card__arrow" aria-hidden="true">
          <AppIcon name="arrow-up-right" :width="18" :height="18" />
        </span>
      </div>
    </div>

    <button
      type="button"
      class="project-card__link"
      :aria-label="`Открыть паспорт проекта ${project.name}`"
      @click="emit('open', project.id)"
    />
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { formatPowerMw } from '@/shared/lib/format/formatNumber';
import { AppIcon } from '@/shared/ui/AppIcon';
import { PROJECT_STATUS_META } from '../config/constants';
import { formatBlocksCount } from '../lib/format/formatBlocks';
import type { Project, ProjectStatusMeta } from '../model/interfaces';
import ProjectProgress from './components/ProjectProgress.vue';
import ProjectStatusBadge from './components/ProjectStatusBadge.vue';

interface Props {
  project: Project
}

interface Emits {
  open: [id: string]
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const statusMeta = computed<ProjectStatusMeta>(() => PROJECT_STATUS_META[props.project.status]);
const progressLabel = computed<string>(() => (
  props.project.status === 'operating' ? 'В эксплуатации' : 'Готовность'
));
</script>

<style scoped lang="scss">
.project-card {
  @include glass-panel($radius-xl);
  @include flex-col(stretch, flex-start, 0);
  @include card-lift;

  position: relative;
  height: 100%;
  overflow: hidden;
}

.project-card__media {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: $color-navy-70;
}

.project-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 900ms $ease-standard, filter 500ms $ease-standard;
  filter: saturate(0.92) contrast(1.04);
}

.project-card__shade {
  @include overlay(1);

  background:
    linear-gradient(180deg, $color-bg-deep-80 0%, transparent 34%, transparent 62%, $color-bg-deep-80 100%),
    linear-gradient(115deg, $color-navy-50 0%, transparent 55%);
  pointer-events: none;
}

.project-card__status {
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 2;
}

.project-card__code {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 2;
  padding: 6px 9px;
  font-size: $font-size-2xs;
  font-weight: $font-weight-bold;
  line-height: 1;
  letter-spacing: 0.12em;
  color: $color-text-primary;
  background: $color-glass-strong;
  border: 1px solid $color-border;
  border-radius: $radius-xs;
  backdrop-filter: blur(10px);
}

.project-card__body {
  @include flex-col(stretch, flex-start, 0);

  flex: 1;
  padding: 22px 24px 24px;
}

.project-card__location {
  @include inline-flex(row, flex-start, center, nowrap, 6px);

  margin-bottom: 10px;
  font-size: $font-size-xs;
  font-weight: $font-weight-medium;
  letter-spacing: 0.04em;
  color: $color-text-muted;
}

.project-card__title {
  margin-bottom: 10px;
  font-size: $font-size-xl;
  font-weight: $font-weight-bold;
  line-height: 1.18;
  color: $color-text-primary;
}

.project-card__description {
  display: -webkit-box;
  margin-bottom: 20px;
  overflow: hidden;
  font-size: $font-size-sm;
  line-height: 1.55;
  color: $color-text-muted;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}

.project-card__metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: $spacing-md;
  padding: 14px 0;
  margin: auto 0 18px;
  border-top: 1px solid $color-border;
  border-bottom: 1px solid $color-border;
}

.project-card__metric {
  @include flex-col(flex-start, center, 4px);

  margin: 0;
}

.project-card__metric-label {
  font-size: $font-size-2xs;
  font-weight: $font-weight-medium;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: $color-text-soft;
}

.project-card__metric-value {
  margin: 0;
  font-size: $font-size-md;
  font-weight: $font-weight-bold;
  line-height: 1.2;
  color: $color-text-primary;
}

.project-card__footer {
  @include flex-between(center, $spacing-md);

  margin-top: auto;
}

.project-card__progress {
  flex: 1;
}

.project-card__arrow {
  @include flex-center(row, 0);
  @include transition((background-color, color, transform), $duration-base, $ease-standard);

  flex: none;
  width: 42px;
  height: 42px;
  color: $color-accent-strong;
  background: $color-accent-08;
  border: 1px solid $color-border-accent;
  border-radius: $radius-round;
}

.project-card__link {
  position: absolute;
  inset: 0;
  z-index: 3;
  border-radius: inherit;

  &:focus-visible {
    @include focus-ring;
  }
}

@include hover-only {
  .project-card:hover {
    .project-card__image {
      transform: scale(1.06);
      filter: saturate(1.05) contrast(1.06);
    }

    .project-card__arrow {
      color: $color-white;
      background: $color-blue;
      transform: rotate(45deg) scale(1.06);
    }
  }
}
</style>
