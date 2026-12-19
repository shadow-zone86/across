<template>
  <article class="project-panel" aria-live="polite">
    <div class="project-panel__media">
      <Transition name="panel-fade" mode="out-in">
        <img
          :key="project.id"
          class="project-panel__image"
          :src="project.image"
          :alt="project.imageAlt"
          width="800"
          height="500"
          loading="lazy"
          decoding="async"
        >
      </Transition>
      <span class="project-panel__shade" aria-hidden="true" />
      <ProjectStatusBadge class="project-panel__status" :status="project.status" size="sm" />
      <span class="project-panel__code">{{ project.countryCode }} · {{ project.country }}</span>
    </div>

    <div class="project-panel__body">
      <p class="project-panel__location">
        <AppIcon name="pin" :width="14" :height="14" />
        {{ project.city }} · {{ project.country }}
      </p>
      <h3 class="project-panel__title">{{ project.name }}</h3>
      <p class="project-panel__description">{{ project.description }}</p>

      <ul class="project-panel__tags" aria-label="Теги проекта">
        <li v-for="tag in project.tags" :key="tag" class="project-panel__tag">
          {{ tag }}
        </li>
      </ul>

      <ProjectProgress
        class="project-panel__progress"
        :value="project.progress"
        :color="meta.color"
        :label="progressLabel"
        :aria-label="`Готовность проекта ${project.name}`"
      />

      <dl class="project-panel__metrics">
        <div class="project-panel__metric">
          <dt class="project-panel__metric-label">Мощность</dt>
          <dd class="project-panel__metric-value">{{ formatPowerMw(project.capacityMw) }}</dd>
        </div>
        <div class="project-panel__metric">
          <dt class="project-panel__metric-label">Энергоблоки</dt>
          <dd class="project-panel__metric-value">{{ project.reactor }}</dd>
        </div>
        <div class="project-panel__metric">
          <dt class="project-panel__metric-label">Старт проекта</dt>
          <dd class="project-panel__metric-value">{{ project.startYear }}</dd>
        </div>
        <div class="project-panel__metric">
          <dt class="project-panel__metric-label">{{ launchLabelTitle }}</dt>
          <dd class="project-panel__metric-value">{{ project.launchLabel }}</dd>
        </div>
      </dl>

      <div class="project-panel__footer">
        <AppButton icon="arrow-up-right" @click="emit('open', project.id)">
          Паспорт проекта
        </AppButton>
        <p class="project-panel__credit">Фото: {{ project.photoCredit }}</p>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import {
  ProjectProgress,
  ProjectStatusBadge,
} from '@/entities/project';
import type { Project, ProjectStatusMeta } from '@/entities/project';
import { formatPowerMw } from '@/shared/lib/format/formatNumber';
import { AppButton } from '@/shared/ui/AppButton';
import { AppIcon } from '@/shared/ui/AppIcon';

interface Props {
  project: Project
  meta: ProjectStatusMeta
}

interface Emits {
  open: [id: string]
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const progressLabel = computed<string>(() => (
  props.project.status === 'operating' ? 'В эксплуатации' : 'Готовность'
));

const launchLabelTitle = computed<string>(() => (
  props.project.status === 'operating' ? 'В эксплуатации' : 'Плановый пуск'
));
</script>

<style scoped lang="scss">
.project-panel {
  @include glass-panel($radius-xl);
  @include flex-col(stretch, flex-start, 0);

  height: 100%;
  overflow: hidden;
  background: $gradient-panel;
}

.project-panel__media {
  position: relative;
  flex: none;
  height: 208px;
  overflow: hidden;
  background: $color-navy-70;
}

.project-panel__image {
  width: 100%;
  height: 208px;
  object-fit: cover;
  filter: saturate(0.95) contrast(1.05);
}

.project-panel__shade {
  @include overlay(1);

  background:
    linear-gradient(180deg, $color-bg-deep-60 0%, transparent 38%, transparent 58%, $color-bg-deep-80 100%),
    linear-gradient(110deg, $color-navy-50 0%, transparent 60%);
  pointer-events: none;
}

.project-panel__status {
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 2;
}

.project-panel__code {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 2;
  padding: 6px 9px;
  font-size: $font-size-2xs;
  font-weight: $font-weight-bold;
  line-height: 1;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: $color-text-primary;
  background: $color-glass-strong;
  border: 1px solid $color-border;
  border-radius: $radius-xs;
  backdrop-filter: blur(10px);
}

.project-panel__body {
  @include flex-col(stretch, flex-start, 0);

  flex: 1;
  padding: 20px 22px 22px;
}

.project-panel__location {
  @include inline-flex(row, flex-start, center, nowrap, 6px);

  margin-bottom: 8px;
  font-size: $font-size-xs;
  font-weight: $font-weight-medium;
  color: $color-text-muted;
}

.project-panel__title {
  font-size: clamp(1.35rem, 2vw, 1.65rem);
  font-weight: $font-weight-bold;
  line-height: 1.14;
  color: $color-text-primary;
}

.project-panel__description {
  margin-top: 10px;
  font-size: $font-size-sm;
  line-height: 1.55;
  color: $color-text-muted;
}

.project-panel__tags {
  @include flex-row(center, flex-start, 6px);

  flex-wrap: wrap;
  margin-top: 14px;
}

.project-panel__tag {
  padding: 5px 9px;
  font-size: $font-size-2xs;
  font-weight: $font-weight-medium;
  line-height: 1.2;
  color: $color-accent-soft;
  background: $color-accent-08;
  border: 1px solid $color-border;
  border-radius: $radius-xs;
}

.project-panel__progress {
  margin-top: 18px;
}

.project-panel__metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px 16px;
  padding: 16px 0 0;
  margin: 16px 0 0;
  border-top: 1px solid $color-border;
}

.project-panel__metric {
  min-width: 0;
  margin: 0;
}

.project-panel__metric-label {
  margin-bottom: 4px;
  font-size: $font-size-2xs;
  font-weight: $font-weight-medium;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: $color-text-soft;
}

.project-panel__metric-value {
  margin: 0;
  font-size: $font-size-sm;
  font-weight: $font-weight-bold;
  line-height: 1.3;
  color: $color-text-primary;
}

.project-panel__footer {
  @include flex-between(center, $spacing-md);

  flex-wrap: wrap;
  padding-top: 18px;
  margin-top: auto;
}

.project-panel__credit {
  flex: 1 1 100%;
  font-size: 0.625rem;
  line-height: 1.4;
  color: $color-text-soft;
}

.panel-fade-enter-active,
.panel-fade-leave-active {
  transition:
    opacity 0.24s $ease-standard,
    transform 0.24s $ease-standard;
}

.panel-fade-enter-from {
  opacity: 0;
  transform: scale(1.03);
}

.panel-fade-leave-to {
  opacity: 0;
  transform: scale(0.985);
}

@include media-max-lg {
  .project-panel__media {
    height: 240px;
  }

  .project-panel__image {
    height: 240px;
  }
}

@include media-max-sm {
  .project-panel__media,
  .project-panel__image {
    height: 190px;
  }
}

@include motion-reduce {
  .panel-fade-enter-active,
  .panel-fade-leave-active {
    transition: opacity 0.01s linear;
  }

  .panel-fade-enter-from,
  .panel-fade-leave-to {
    transform: none;
  }
}
</style>
