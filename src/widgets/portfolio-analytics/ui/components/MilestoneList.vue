<template>
  <article class="milestone-list">
    <header class="milestone-list__head">
      <div>
        <p class="milestone-list__eyebrow">Горизонт планирования</p>
        <h3 class="milestone-list__title">Ближайшие вехи портфеля</h3>
      </div>
      <span class="milestone-list__chip">2026 — 2027</span>
    </header>

    <ol class="milestone-list__items">
      <li
        v-for="item in items"
        :key="item.id"
        class="milestone-list__item"
        :style="{ '--milestone-color': item.color }"
      >
        <span class="milestone-list__year">{{ item.year }}</span>
        <span class="milestone-list__marker" aria-hidden="true" />
        <div class="milestone-list__content">
          <p class="milestone-list__name">{{ item.projectName }}</p>
          <p class="milestone-list__title-text">{{ item.title }}</p>
        </div>
        <span class="milestone-list__status">{{ item.statusLabel }}</span>
      </li>
    </ol>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import {
  getProjectById,
  PROJECT_STATUS_META,
} from '@/entities/project';
import { MILESTONES, STATUS_LINE_COLORS } from '../../config/constants';

const items = computed(() => MILESTONES.map((item) => {
  const project = getProjectById(item.projectId);

  return {
    ...item,
    projectName: project?.name ?? item.projectId,
    statusLabel: PROJECT_STATUS_META[item.status].label,
    color: STATUS_LINE_COLORS[item.status],
  };
}));
</script>

<style scoped lang="scss">
.milestone-list {
  @include glass-panel($radius-xl);
  @include flex-col(stretch, flex-start, 0);

  height: 100%;
  padding: 26px 28px 24px;
}

.milestone-list__head {
  @include flex-between(flex-start, $spacing-md);

  margin-bottom: 22px;
}

.milestone-list__eyebrow {
  margin-bottom: 7px;
  font-size: $font-size-2xs;
  font-weight: $font-weight-bold;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: $color-accent-strong;
}

.milestone-list__title {
  font-size: $font-size-fluid-heading;
  font-weight: $font-weight-bold;
  line-height: 1.12;
  color: $color-text-primary;
}

.milestone-list__chip {
  flex: none;
  padding: 7px 11px;
  font-size: $font-size-2xs;
  font-weight: $font-weight-bold;
  letter-spacing: 0.06em;
  color: $color-text-muted;
  background: $color-white-04;
  border: 1px solid $color-border;
  border-radius: $radius-pill;
}

.milestone-list__items {
  @include flex-col(stretch, flex-start, 0);

  flex: 1;
  justify-content: space-between;
  margin: 0;
  list-style: none;
}

.milestone-list__item {
  position: relative;
  display: grid;
  grid-template-columns: 62px 16px minmax(0, 1fr) auto;
  gap: 14px;
  align-items: center;
  padding: 13px 0;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 76px;
    width: 1px;
    background: $color-border;
  }

  &:first-child::before {
    top: 50%;
  }

  &:last-child::before {
    bottom: 50%;
  }
}

.milestone-list__year {
  font-size: $font-size-lg;
  font-weight: $font-weight-bold;
  line-height: 1;
  color: var(--milestone-color);
  font-variant-numeric: tabular-nums;
}

.milestone-list__marker {
  position: relative;
  z-index: 1;
  width: 11px;
  height: 11px;
  background: $color-bg-elevated;
  border: 2px solid var(--milestone-color);
  border-radius: $radius-round;
  box-shadow: 0 0 14px var(--milestone-color);
  justify-self: center;
}

.milestone-list__content {
  min-width: 0;
}

.milestone-list__name {
  font-size: $font-size-sm;
  font-weight: $font-weight-bold;
  line-height: 1.3;
  color: $color-text-primary;
}

.milestone-list__title-text {
  margin-top: 2px;
  font-size: $font-size-xs;
  line-height: 1.4;
  color: $color-text-muted;
}

.milestone-list__status {
  padding: 5px 9px;
  font-size: 0.625rem;
  font-weight: $font-weight-bold;
  line-height: 1;
  letter-spacing: 0.08em;
  color: var(--milestone-color);
  text-transform: uppercase;
  white-space: nowrap;
  background: $color-white-04;
  border: 1px solid $color-border;
  border-radius: $radius-pill;
}

@include media-max-md {
  .milestone-list__item {
    grid-template-columns: 52px 14px minmax(0, 1fr);

    &::before {
      left: 66px;
    }
  }

  .milestone-list__status {
    display: none;
  }
}

@include media-max-sm {
  .milestone-list {
    padding: 22px 18px;
  }

  .milestone-list__head {
    flex-wrap: wrap;
  }
}
</style>
