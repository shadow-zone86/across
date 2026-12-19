<template>
  <article class="readiness-gauge">
    <header class="readiness-gauge__head">
      <p class="readiness-gauge__eyebrow">Готовность строящихся</p>
      <h3 class="readiness-gauge__title">Средний прогресс</h3>
    </header>

    <div class="readiness-gauge__body">
      <div
        class="readiness-gauge__ring"
        :style="gaugeStyle"
        role="img"
        :aria-label="`Средняя готовность строящихся проектов: ${stats.averageConstructionProgress}%`"
      >
        <div class="readiness-gauge__hole">
          <span class="readiness-gauge__value">{{ stats.averageConstructionProgress }}%</span>
          <span class="readiness-gauge__caption">средняя</span>
        </div>
      </div>

      <ul class="readiness-gauge__stats">
        <li v-for="item in statsItems" :key="item.label" class="readiness-gauge__stat">
          <span class="readiness-gauge__stat-value" :style="{ color: item.color }">{{ item.value }}</span>
          <span class="readiness-gauge__stat-label">{{ item.label }}</span>
        </li>
      </ul>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue';
import { getPortfolioStats } from '@/entities/project';

const stats = getPortfolioStats();
const progress = stats.averageConstructionProgress;

const gaugeStyle = computed<CSSProperties>(() => ({
  background: `conic-gradient(var(--color-accent-strong) 0% ${progress}%, var(--color-white-08) ${progress}% 100%)`,
}));

const statsItems = [
  { label: 'действуют', value: stats.operatingCount, color: 'var(--color-mint)' },
  { label: 'строятся', value: stats.constructionCount, color: 'var(--color-accent-strong)' },
  { label: 'готовятся', value: stats.preparationCount, color: 'var(--color-amber)' },
];
</script>

<style scoped lang="scss">
.readiness-gauge {
  @include glass-panel($radius-xl);
  @include flex-col(stretch, space-between, 22px);

  height: 100%;
  padding: 26px 28px 28px;
}

.readiness-gauge__eyebrow {
  margin-bottom: 7px;
  font-size: $font-size-2xs;
  font-weight: $font-weight-bold;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: $color-accent-strong;
}

.readiness-gauge__title {
  font-size: $font-size-fluid-heading;
  font-weight: $font-weight-bold;
  line-height: 1.12;
  color: $color-text-primary;
}

.readiness-gauge__body {
  @include flex-row(center, flex-start, 26px);

  flex-wrap: wrap;
}

.readiness-gauge__ring {
  @include flex-center(row, 0);

  flex: none;
  width: 164px;
  height: 164px;
  border-radius: $radius-round;
  box-shadow: 0 0 44px $color-accent-16;
}

.readiness-gauge__hole {
  @include flex-col(center, center, 2px);

  width: 118px;
  height: 118px;
  background: $color-bg-card;
  border: 1px solid $color-border;
  border-radius: $radius-round;
}

.readiness-gauge__value {
  font-size: 2.1rem;
  font-weight: $font-weight-bold;
  line-height: 1;
  color: $color-text-primary;
}

.readiness-gauge__caption {
  font-size: 0.625rem;
  font-weight: $font-weight-medium;
  letter-spacing: 0.08em;
  color: $color-text-muted;
  text-transform: uppercase;
}

.readiness-gauge__stats {
  @include flex-col(flex-start, center, 12px);

  flex: 1;
  min-width: 130px;
}

.readiness-gauge__stat {
  @include flex-between(center, $spacing-md);

  width: 100%;
  padding-bottom: 10px;
  border-bottom: 1px solid $color-border;

  &:last-child {
    padding-bottom: 0;
    border-bottom: 0;
  }
}

.readiness-gauge__stat-value {
  font-size: $font-size-xl;
  font-weight: $font-weight-bold;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.readiness-gauge__stat-label {
  font-size: $font-size-xs;
  color: $color-text-muted;
}

@include media-max-sm {
  .readiness-gauge {
    padding: 22px 18px 24px;
  }

  .readiness-gauge__body {
    justify-content: center;
  }
}
</style>
