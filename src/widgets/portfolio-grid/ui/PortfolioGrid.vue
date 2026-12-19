<template>
  <section id="projects" class="portfolio-grid" aria-labelledby="projects-title">
    <AppContainer>
      <AppSectionHeader
        v-reveal
        index="03"
        eyebrow="Портфель проектов"
        description="Действующие станции, площадки в активной фазе и проекты на подходе. Откройте паспорт, чтобы увидеть этапы и показатели."
      >
        <template #title>
          <span id="projects-title">От первой сваи <span class="portfolio-grid__accent">до мощности</span>.</span>
        </template>
      </AppSectionHeader>

      <div v-reveal class="portfolio-grid__toolbar">
        <div class="portfolio-grid__filters" role="group" aria-label="Фильтр проектов по статусу">
          <button
            v-for="filter in filters"
            :key="filter.id"
            type="button"
            class="portfolio-grid__filter"
            :class="{ 'portfolio-grid__filter--active': activeFilter === filter.id }"
            :aria-pressed="activeFilter === filter.id"
            @click="activeFilter = filter.id"
          >
            <span v-if="filter.color" class="portfolio-grid__filter-dot" :style="{ background: filter.color }" aria-hidden="true" />
            {{ filter.label }}
            <span class="portfolio-grid__filter-count">{{ filter.count }}</span>
          </button>
        </div>
        <p class="portfolio-grid__summary">
          Показано <strong>{{ filteredProjects.length }}</strong> из {{ PROJECTS.length }}
        </p>
      </div>

      <div class="portfolio-grid__cards">
        <ProjectCard
          v-for="project in filteredProjects"
          :key="project.id"
          v-reveal
          :project="project"
          @open="projectStore.openProjectModal"
        />
      </div>

      <ProjectModal />
    </AppContainer>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  PROJECTS,
  ProjectCard,
  PROJECT_STATUS_META,
  PROJECT_STATUS_ORDER,
  useProjectStore,
} from '@/entities/project';
import type { Project, ProjectFilter } from '@/entities/project';
import { AppContainer } from '@/shared/ui/AppContainer';
import { AppSectionHeader } from '@/shared/ui/AppSectionHeader';
import { FILTER_ALL_LABEL } from '../config/constants';
import ProjectModal from './components/ProjectModal.vue';

interface FilterOption {
  id: ProjectFilter
  label: string
  count: number
  color?: string
}

const projectStore = useProjectStore();
const activeFilter = ref<ProjectFilter>('all');

const filters = computed<FilterOption[]>(() => [
  { id: 'all', label: FILTER_ALL_LABEL, count: PROJECTS.length },
  ...PROJECT_STATUS_ORDER.map((status) => ({
    id: status,
    label: PROJECT_STATUS_META[status].plural,
    count: PROJECTS.filter((project) => project.status === status).length,
    color: PROJECT_STATUS_META[status].color,
  })),
]);

const filteredProjects = computed<Project[]>(() => (
  activeFilter.value === 'all'
    ? [...PROJECTS]
    : PROJECTS.filter((project) => project.status === activeFilter.value)
));
</script>

<style scoped lang="scss">
.portfolio-grid {
  position: relative;
  padding: clamp(56px, 7vw, 96px) 0;
}

.portfolio-grid__accent {
  @include gradient-text;
}

.portfolio-grid__toolbar {
  @include flex-between(center, $spacing-lg);

  flex-wrap: wrap;
  margin-bottom: 26px;
}

.portfolio-grid__filters {
  @include flex-row(center, flex-start, 8px);

  flex-wrap: wrap;
}

.portfolio-grid__filter {
  @include inline-flex(row, center, center, nowrap, 8px);
  @include touch-target(42px);
  @include transition((background-color, border-color, color, box-shadow), $duration-base, $ease-standard);

  padding: 0 15px;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
  line-height: 1;
  color: $color-text-muted;
  background: $color-white-04;
  border: 1px solid $color-border;
  border-radius: $radius-pill;

  &:focus-visible {
    @include focus-ring;
  }

  @include hover-only {
    &:hover {
      color: $color-text-primary;
      background: $color-white-08;
      border-color: $color-border-strong;
    }
  }
}

.portfolio-grid__filter--active {
  color: $color-white;
  background: $gradient-primary;
  border-color: $color-white-16;
  box-shadow: 0 10px 24px $color-blue-24;

  @include hover-only {
    &:hover {
      color: $color-white;
      background: $gradient-primary;
      border-color: $color-white-24;
    }
  }
}

.portfolio-grid__filter-dot {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: $radius-round;
}

.portfolio-grid__filter-count {
  @include flex-center(row, 0);

  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  font-size: $font-size-2xs;
  font-weight: $font-weight-bold;
  color: inherit;
  background: $color-white-10;
  border-radius: $radius-pill;

  .portfolio-grid__filter--active & {
    background: $color-bg-deep-60;
  }
}

.portfolio-grid__summary {
  font-size: $font-size-sm;
  color: $color-text-muted;

  strong {
    font-weight: $font-weight-bold;
    color: $color-text-primary;
  }
}

.portfolio-grid__cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: $spacing-lg;
}

@include media-max-lg {
  .portfolio-grid__cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@include media-max-md {
  .portfolio-grid__toolbar {
    align-items: flex-start;
  }
}

@include media-max-sm {
  .portfolio-grid__cards {
    grid-template-columns: 1fr;
  }
}
</style>
