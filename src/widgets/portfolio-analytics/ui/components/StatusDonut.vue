<template>
  <article class="status-donut">
    <header class="status-donut__head">
      <div>
        <p class="status-donut__eyebrow">Структура мощности</p>
        <h3 class="status-donut__title">Три статуса портфеля</h3>
      </div>
      <span class="status-donut__chip">{{ formatProjectsCount(stats.projectCount) }}</span>
    </header>

    <div class="status-donut__content">
      <div class="status-donut__chart" :style="donutStyle" role="img" :aria-label="ariaLabel">
        <div class="status-donut__hole">
          <span class="status-donut__total">{{ formatPowerGw(stats.capacityMw) }}</span>
          <span class="status-donut__total-label">суммарная мощность</span>
        </div>
      </div>

      <ul class="status-donut__legend">
        <li
          v-for="item in items"
          :key="item.status"
          class="status-donut__legend-item"
          :style="{ '--item-color': item.lineColor }"
        >
          <span class="status-donut__dot" aria-hidden="true" />
          <div class="status-donut__legend-text">
            <p class="status-donut__legend-name">{{ item.label }}</p>
            <p class="status-donut__legend-meta">
              {{ formatProjectsCount(item.projectCount) }} · {{ formatPowerMw(item.capacityMw) }}
            </p>
          </div>
          <span class="status-donut__share">{{ item.sharePercent }}%</span>
        </li>
      </ul>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue';
import {
  formatProjectsCount,
  getPortfolioStats,
  getStatusBreakdown,
} from '@/entities/project';
import { formatPowerGw, formatPowerMw } from '@/shared/lib/format/formatNumber';
import { STATUS_LINE_COLORS } from '../../config/constants';

const stats = getPortfolioStats();
const breakdown = getStatusBreakdown();
const totalCapacity = stats.capacityMw;

const items = computed(() => {
  let cursor = 0;

  return breakdown.map((item) => {
    const start = cursor;
    const share = totalCapacity > 0 ? (item.capacityMw / totalCapacity) * 100 : 0;

    cursor += share;

    return {
      ...item,
      lineColor: STATUS_LINE_COLORS[item.status],
      start,
      end: cursor,
    };
  });
});

const donutStyle = computed<CSSProperties>(() => ({
  background: `conic-gradient(${items.value
    .map((item) => `${item.lineColor} ${item.start}% ${item.end}%`)
    .join(', ')})`,
}));

const ariaLabel = computed<string>(() => (
  items.value
    .map((item) => `${item.label}: ${formatPowerMw(item.capacityMw)}, ${item.sharePercent}%`)
    .join('; ')
));
</script>

<style scoped lang="scss">
.status-donut {
  @include glass-panel($radius-xl);
  @include flex-col(stretch, flex-start, 0);

  height: 100%;
  padding: 26px 28px 28px;
}

.status-donut__head {
  @include flex-between(flex-start, $spacing-md);

  margin-bottom: 26px;
}

.status-donut__eyebrow {
  margin-bottom: 7px;
  font-size: $font-size-2xs;
  font-weight: $font-weight-bold;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: $color-accent-strong;
}

.status-donut__title {
  font-size: $font-size-fluid-heading;
  font-weight: $font-weight-bold;
  line-height: 1.12;
  color: $color-text-primary;
}

.status-donut__chip {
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

.status-donut__content {
  @include flex-row(center, flex-start, 28px);

  flex: 1;
  flex-wrap: wrap;
}

.status-donut__chart {
  @include flex-center(row, 0);

  position: relative;
  flex: none;
  width: 210px;
  height: 210px;
  border-radius: $radius-round;
  box-shadow: 0 0 44px $color-accent-16;
  transition: transform 500ms $ease-standard;

  @include hover-only {
    &:hover {
      transform: scale(1.025) rotate(2deg);
    }
  }
}

.status-donut__hole {
  @include flex-col(center, center, 4px);

  width: 138px;
  height: 138px;
  text-align: center;
  background: $color-bg-card;
  border: 1px solid $color-border;
  border-radius: $radius-round;
  box-shadow: inset 0 0 24px $color-blue-16;
}

.status-donut__total {
  font-size: 1.55rem;
  font-weight: $font-weight-bold;
  line-height: 1;
  color: $color-text-primary;
  white-space: nowrap;
}

.status-donut__total-label {
  max-width: 90px;
  font-size: 0.625rem;
  font-weight: $font-weight-medium;
  line-height: 1.3;
  letter-spacing: 0.05em;
  color: $color-text-muted;
  text-transform: uppercase;
}

.status-donut__legend {
  @include flex-col(stretch, center, 14px);

  flex: 1;
  min-width: 200px;
}

.status-donut__legend-item {
  @include flex-row(center, flex-start, 11px);

  padding-bottom: 14px;
  border-bottom: 1px solid $color-border;

  &:last-child {
    padding-bottom: 0;
    border-bottom: 0;
  }
}

.status-donut__dot {
  flex: none;
  width: 10px;
  height: 10px;
  background: var(--item-color);
  border-radius: $radius-round;
  box-shadow: 0 0 12px var(--item-color);
}

.status-donut__legend-text {
  flex: 1;
  min-width: 0;
}

.status-donut__legend-name {
  font-size: $font-size-sm;
  font-weight: $font-weight-bold;
  line-height: 1.25;
  color: $color-text-primary;
}

.status-donut__legend-meta {
  margin-top: 2px;
  font-size: $font-size-xs;
  line-height: 1.35;
  color: $color-text-muted;
}

.status-donut__share {
  flex: none;
  font-size: $font-size-lg;
  font-weight: $font-weight-bold;
  color: $color-text-primary;
  font-variant-numeric: tabular-nums;
}

@include media-max-sm {
  .status-donut {
    padding: 22px 18px 24px;
  }

  .status-donut__content {
    justify-content: center;
  }

  .status-donut__chart {
    width: 190px;
    height: 190px;
  }

  .status-donut__hole {
    width: 124px;
    height: 124px;
  }
}
</style>
