<template>
  <article class="country-bars">
    <header class="country-bars__head">
      <div>
        <p class="country-bars__eyebrow">География мощности</p>
        <h3 class="country-bars__title">Страны портфеля</h3>
      </div>
      <span class="country-bars__chip">{{ items.length }} стран · {{ formatPowerGw(stats.capacityMw) }}</span>
    </header>

    <ol class="country-bars__list">
      <li
        v-for="(item, index) in items"
        :key="item.country"
        class="country-bars__row"
        :style="{ '--row-index': index, '--bar-width': `${item.barWidthPercent}%` }"
      >
        <span class="country-bars__rank">{{ String(index + 1).padStart(2, '0') }}</span>
        <div class="country-bars__info">
          <p class="country-bars__country">
            {{ item.country }}
            <span class="country-bars__code">{{ item.countryCode }}</span>
          </p>
          <div class="country-bars__track" aria-hidden="true">
            <span class="country-bars__bar" />
          </div>
        </div>
        <div class="country-bars__value">
          <span class="country-bars__power">{{ formatPowerMw(item.capacityMw) }}</span>
          <span class="country-bars__count">{{ formatProjectsCount(item.projectCount) }}</span>
        </div>
      </li>
    </ol>
  </article>
</template>

<script setup lang="ts">
import {
  formatProjectsCount,
  getCountryBreakdown,
  getPortfolioStats,
} from '@/entities/project';
import { formatPowerGw, formatPowerMw } from '@/shared/lib/format/formatNumber';

const stats = getPortfolioStats();
const items = getCountryBreakdown();
</script>

<style scoped lang="scss">
.country-bars {
  @include glass-panel($radius-xl);
  @include flex-col(stretch, flex-start, 0);

  height: 100%;
  padding: 26px 28px 24px;
}

.country-bars__head {
  @include flex-between(flex-start, $spacing-md);

  margin-bottom: 20px;
}

.country-bars__eyebrow {
  margin-bottom: 7px;
  font-size: $font-size-2xs;
  font-weight: $font-weight-bold;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: $color-accent-strong;
}

.country-bars__title {
  font-size: $font-size-fluid-heading;
  font-weight: $font-weight-bold;
  line-height: 1.12;
  color: $color-text-primary;
}

.country-bars__chip {
  flex: none;
  padding: 7px 11px;
  font-size: $font-size-2xs;
  font-weight: $font-weight-bold;
  letter-spacing: 0.04em;
  color: $color-text-muted;
  background: $color-white-04;
  border: 1px solid $color-border;
  border-radius: $radius-pill;
}

.country-bars__list {
  @include flex-col(stretch, flex-start, 10px);

  flex: 1;
  justify-content: space-between;
  margin: 0;
  list-style: none;
}

.country-bars__row {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
}

.country-bars__rank {
  font-size: $font-size-2xs;
  font-weight: $font-weight-bold;
  letter-spacing: 0.08em;
  color: $color-text-soft;
  font-variant-numeric: tabular-nums;
}

.country-bars__info {
  min-width: 0;
}

.country-bars__country {
  @include inline-flex(row, flex-start, center, nowrap, 7px);

  margin-bottom: 5px;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
  line-height: 1.2;
  color: $color-text-primary;
}

.country-bars__code {
  padding: 2px 5px;
  font-size: 0.5625rem;
  font-weight: $font-weight-bold;
  letter-spacing: 0.08em;
  color: $color-text-muted;
  background: $color-white-06;
  border-radius: 4px;
}

.country-bars__track {
  height: 7px;
  overflow: hidden;
  background: $color-white-06;
  border-radius: $radius-pill;
}

.country-bars__bar {
  display: block;
  width: var(--bar-width);
  height: 100%;
  background: linear-gradient(90deg, $color-blue 0%, $color-accent 55%, $color-accent-strong 100%);
  border-radius: inherit;
  box-shadow: 0 0 14px $color-accent-24;
  transform-origin: left center;
  animation: bar-grow 1.1s $ease-standard both;
  animation-delay: calc(var(--row-index) * 70ms + 100ms);
}

.country-bars__value {
  @include flex-col(flex-end, center, 2px);

  text-align: right;
}

.country-bars__power {
  font-size: $font-size-sm;
  font-weight: $font-weight-bold;
  line-height: 1.2;
  color: $color-text-primary;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.country-bars__count {
  font-size: 0.625rem;
  color: $color-text-soft;
  white-space: nowrap;
}

@keyframes bar-grow {
  from {
    opacity: 0.2;
    transform: scaleX(0);
  }

  to {
    opacity: 1;
    transform: scaleX(1);
  }
}

@include media-max-sm {
  .country-bars {
    padding: 22px 18px;
  }

  .country-bars__head {
    flex-wrap: wrap;
  }

  .country-bars__row {
    grid-template-columns: 22px minmax(0, 1fr) auto;
    gap: 8px;
  }
}

@include motion-reduce {
  .country-bars__bar {
    animation: none;
  }
}
</style>
