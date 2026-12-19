<template>
  <AppModal :open="isOpen" :label="modalLabel" @close="projectStore.closeProjectModal()">
    <div v-if="project" class="project-modal">
      <div class="project-modal__media">
        <img
          class="project-modal__image"
          :src="project.image"
          :alt="project.imageAlt"
          width="800"
          height="1000"
          decoding="async"
        >
        <span class="project-modal__shade" aria-hidden="true" />
        <ProjectStatusBadge class="project-modal__status" :status="project.status" />
        <p class="project-modal__place">
          <AppIcon name="pin" :width="15" :height="15" />
          {{ project.country }} · {{ project.city }}
        </p>
      </div>

      <div class="project-modal__content">
        <p class="project-modal__eyebrow">Паспорт проекта · {{ project.countryCode }}</p>
        <h2 class="project-modal__title">{{ project.name }}</h2>
        <p class="project-modal__description">{{ project.description }}</p>

        <ul class="project-modal__tags" aria-label="Теги проекта">
          <li v-for="tag in project.tags" :key="tag" class="project-modal__tag">{{ tag }}</li>
        </ul>

        <ProjectProgress
          class="project-modal__progress"
          :value="project.progress"
          :color="meta.color"
          :label="progressLabel"
          :aria-label="`Готовность проекта ${project.name}`"
        />

        <dl class="project-modal__metrics">
          <div class="project-modal__metric">
            <dt>Мощность</dt>
            <dd>{{ formatPowerMw(project.capacityMw) }}</dd>
          </div>
          <div class="project-modal__metric">
            <dt>Состав</dt>
            <dd>{{ formatBlocksCount(project.blocks) }}</dd>
          </div>
          <div class="project-modal__metric">
            <dt>Реакторы</dt>
            <dd>{{ project.reactor }}</dd>
          </div>
          <div class="project-modal__metric">
            <dt>Старт · {{ launchTitle }}</dt>
            <dd>{{ project.startYear }} · {{ project.launchLabel }}</dd>
          </div>
        </dl>

        <section class="project-modal__stages" aria-label="Этапы реализации">
          <h3 class="project-modal__section-title">Этапы реализации</h3>
          <ol class="project-modal__stage-list">
            <li
              v-for="stage in stages"
              :key="stage.id"
              class="project-modal__stage"
              :class="`project-modal__stage--${stage.state}`"
            >
              <span class="project-modal__stage-icon" aria-hidden="true">
                <AppIcon :name="stageIcon(stage.state)" :width="14" :height="14" />
              </span>
              <div class="project-modal__stage-body">
                <p class="project-modal__stage-title">{{ stage.title }}</p>
                <p class="project-modal__stage-state">{{ STAGE_STATE_LABELS[stage.state] }}</p>
              </div>
            </li>
          </ol>
        </section>

        <div class="project-modal__actions">
          <AppButton icon="map" icon-position="left" @click="showOnMap">
            Показать на карте
          </AppButton>
          <AppButton variant="secondary" @click="projectStore.closeProjectModal()">
            Закрыть
          </AppButton>
        </div>

        <p class="project-modal__credit">
          Фото: {{ project.photoCredit }}. {{ DATA_DISCLAIMER }}
        </p>
      </div>
    </div>
  </AppModal>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import {
  formatBlocksCount,
  getProjectStages,
  ProjectProgress,
  ProjectStatusBadge,
  PROJECT_STATUS_META,
  useProjectStore,
} from '@/entities/project';
import type {
  Project,
  ProjectStage,
  ProjectStageState,
  ProjectStatusMeta,
} from '@/entities/project';
import { DATA_DISCLAIMER } from '@/shared/config/site';
import { scrollToSection } from '@/shared/lib/dom/scrollToSection';
import { formatPowerMw } from '@/shared/lib/format/formatNumber';
import type { IconName } from '@/shared/model/types';
import { AppButton } from '@/shared/ui/AppButton';
import { AppIcon } from '@/shared/ui/AppIcon';
import { AppModal } from '@/shared/ui/AppModal';
import { STAGE_STATE_LABELS } from '../../config/constants';

const projectStore = useProjectStore();

const project = computed<Project | null>(() => projectStore.modalProject);
const isOpen = computed<boolean>(() => project.value !== null);
const meta = computed<ProjectStatusMeta>(
  () => PROJECT_STATUS_META[project.value?.status ?? 'construction'],
);
const modalLabel = computed<string>(() => (
  project.value ? `Паспорт проекта ${project.value.name}` : 'Паспорт проекта'
));
const progressLabel = computed<string>(() => (
  project.value?.status === 'operating' ? 'В эксплуатации' : 'Готовность'
));
const launchTitle = computed<string>(() => (
  project.value?.status === 'operating' ? 'эксплуатация' : 'пуск'
));
const stages = computed<ProjectStage[]>(() => getProjectStages(project.value?.progress ?? 0));

function stageIcon(state: ProjectStageState): IconName {
  if (state === 'done') {
    return 'check';
  }

  return state === 'current' ? 'clock' : 'target';
}

function showOnMap(): void {
  const current = project.value;

  if (!current) {
    return;
  }

  projectStore.focusProjectOnMap(current.id);
  scrollToSection('map');
}
</script>

<style scoped lang="scss">
.project-modal {
  display: grid;
  grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
  min-height: 620px;
}

.project-modal__media {
  position: relative;
  min-height: 100%;
  overflow: hidden;
  background: $color-navy-70;
}

.project-modal__image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.95) contrast(1.05);
}

.project-modal__shade {
  @include overlay(1);

  background:
    linear-gradient(180deg, $color-bg-deep-60 0%, transparent 36%, transparent 55%, $color-bg-deep-80 100%),
    linear-gradient(110deg, $color-navy-50 0%, transparent 62%);
  pointer-events: none;
}

.project-modal__status {
  position: absolute;
  top: 18px;
  left: 18px;
  z-index: 2;
}

.project-modal__place {
  @include inline-flex(row, flex-start, center, nowrap, 7px);

  position: absolute;
  right: 18px;
  bottom: 18px;
  left: 18px;
  z-index: 2;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
  color: $color-text-primary;
}

.project-modal__content {
  padding: 54px 32px 28px;
}

.project-modal__eyebrow {
  margin-bottom: 10px;
  font-size: $font-size-2xs;
  font-weight: $font-weight-bold;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: $color-accent-strong;
}

.project-modal__title {
  font-size: clamp(1.7rem, 3vw, 2.4rem);
  font-weight: $font-weight-bold;
  line-height: 1.08;
  color: $color-text-primary;
}

.project-modal__description {
  margin-top: 14px;
  font-size: $font-size-md;
  line-height: 1.58;
  color: $color-text;
}

.project-modal__tags {
  @include flex-row(center, flex-start, 7px);

  flex-wrap: wrap;
  margin-top: 16px;
}

.project-modal__tag {
  padding: 6px 10px;
  font-size: $font-size-2xs;
  font-weight: $font-weight-medium;
  color: $color-accent-soft;
  background: $color-accent-08;
  border: 1px solid $color-border;
  border-radius: $radius-xs;
}

.project-modal__progress {
  margin-top: 22px;
}

.project-modal__metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  padding: 18px 0;
  margin: 20px 0 0;
  border-top: 1px solid $color-border;
  border-bottom: 1px solid $color-border;
}

.project-modal__metric {
  min-width: 0;
  margin: 0;

  dt {
    margin-bottom: 5px;
    font-size: $font-size-2xs;
    font-weight: $font-weight-medium;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: $color-text-soft;
  }

  dd {
    margin: 0;
    font-size: $font-size-sm;
    font-weight: $font-weight-bold;
    line-height: 1.35;
    color: $color-text-primary;
  }
}

.project-modal__stages {
  margin-top: 22px;
}

.project-modal__section-title {
  margin-bottom: 14px;
  font-size: $font-size-sm;
  font-weight: $font-weight-bold;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: $color-text-primary;
}

.project-modal__stage-list {
  @include flex-col(stretch, flex-start, 10px);

  margin: 0;
  list-style: none;
}

.project-modal__stage {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr);
  gap: 11px;
  align-items: center;
}

.project-modal__stage-icon {
  @include flex-center(row, 0);

  width: 28px;
  height: 28px;
  color: $color-text-soft;
  background: $color-white-04;
  border: 1px solid $color-border;
  border-radius: $radius-round;
}

.project-modal__stage-body {
  @include flex-between(center, $spacing-sm);
}

.project-modal__stage-title {
  font-size: $font-size-sm;
  line-height: 1.35;
  color: $color-text-muted;
}

.project-modal__stage-state {
  flex: none;
  font-size: $font-size-2xs;
  font-weight: $font-weight-bold;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: $color-text-soft;
}

.project-modal__stage--done {
  .project-modal__stage-icon {
    color: $color-mint;
    background: $color-mint-12;
    border-color: $color-mint-20;
  }

  .project-modal__stage-title {
    color: $color-text;
  }
}

.project-modal__stage--current {
  .project-modal__stage-icon {
    color: $color-accent-strong;
    background: $color-accent-12;
    border-color: $color-border-accent;
    box-shadow: 0 0 16px $color-accent-24;
  }

  .project-modal__stage-title {
    font-weight: $font-weight-bold;
    color: $color-text-primary;
  }

  .project-modal__stage-state {
    color: $color-accent-strong;
  }
}

.project-modal__actions {
  @include flex-row(center, flex-start, $spacing-sm);

  flex-wrap: wrap;
  margin-top: 26px;
}

.project-modal__credit {
  margin-top: 18px;
  font-size: 0.625rem;
  line-height: 1.5;
  color: $color-text-soft;
}

@include media-max-md {
  .project-modal {
    grid-template-columns: 1fr;
    min-height: 0;
  }

  .project-modal__media {
    height: 220px;
    min-height: 0;
  }

  .project-modal__content {
    padding: 24px 20px 22px;
  }

  .project-modal__metrics {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}

@include media-max-sm {
  .project-modal__actions {
    :deep(.app-button) {
      flex: 1 1 100%;
    }
  }
}
</style>
