<template>
  <div class="hero-kpis" role="list" aria-label="Портфель строительства в цифрах">
    <div
      v-for="item in items"
      :key="item.id"
      class="hero-kpis__item"
      role="listitem"
    >
      <span class="hero-kpis__icon" aria-hidden="true">
        <AppIcon :name="item.icon" :width="18" :height="18" />
      </span>
      <p class="hero-kpis__value">
        <HeroKpiValue :target="item.value" :decimals="item.decimals" :delay="item.delay" />
        <span v-if="item.suffix" class="hero-kpis__suffix">{{ item.suffix }}</span>
      </p>
      <p class="hero-kpis__label">{{ item.label }}</p>
      <p class="hero-kpis__hint">{{ item.hint }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { formatBlocksCount, getPortfolioStats } from '@/entities/project';
import type { IconName } from '@/shared/model/types';
import { AppIcon } from '@/shared/ui/AppIcon';
import HeroKpiValue from './HeroKpiValue.vue';

interface KpiItem {
  id: string
  icon: IconName
  value: number
  decimals: number
  suffix: string
  label: string
  hint: string
  delay: number
}

const stats = getPortfolioStats();

const items = computed<KpiItem[]>(() => [
  {
    id: 'projects',
    icon: 'layers',
    value: stats.projectCount,
    decimals: 0,
    suffix: '',
    label: 'проектов в портфеле',
    hint: `в ${stats.countryCount} странах мира`,
    delay: 250,
  },
  {
    id: 'capacity',
    icon: 'bolt',
    value: stats.capacityMw / 1000,
    decimals: 1,
    suffix: ' ГВт',
    label: 'суммарной мощности',
    hint: `${formatBlocksCount(stats.blockCount)}`,
    delay: 380,
  },
  {
    id: 'construction',
    icon: 'cube',
    value: stats.constructionCount,
    decimals: 0,
    suffix: '',
    label: 'площадок в активной стройке',
    hint: 'от первой сваи до пусконаладки',
    delay: 510,
  },
  {
    id: 'progress',
    icon: 'trend-up',
    value: stats.averageConstructionProgress,
    decimals: 0,
    suffix: '%',
    label: 'средняя готовность строящихся',
    hint: 'по шести проектам в работе',
    delay: 640,
  },
]);
</script>

<style scoped lang="scss">
.hero-kpis {
  @include glass-panel($radius-xl);

  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;
  background: $gradient-panel;
}

.hero-kpis__item {
  position: relative;
  padding: 22px 24px 24px;
  border-left: 1px solid $color-border;
  transition: background-color $duration-base $ease-standard;

  &:first-child {
    border-left: 0;
  }

  @include hover-only {
    &:hover {
      background: $color-white-04;
    }
  }
}

.hero-kpis__icon {
  @include flex-center(row, 0);

  position: absolute;
  top: 20px;
  right: 20px;
  width: 34px;
  height: 34px;
  color: $color-accent-strong;
  background: $color-accent-08;
  border: 1px solid $color-border-accent;
  border-radius: $radius-round;
}

.hero-kpis__value {
  display: flex;
  align-items: baseline;
  gap: 4px;
  padding-right: 44px;
  font-size: clamp(1.9rem, 3vw, 2.7rem);
  font-weight: $font-weight-bold;
  line-height: 1;
  color: $color-text-primary;
  letter-spacing: -0.01em;
}

.hero-kpis__suffix {
  font-size: 0.6em;
  font-weight: $font-weight-bold;
  color: $color-accent-strong;
}

.hero-kpis__label {
  margin-top: 10px;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
  line-height: 1.35;
  color: $color-text;
}

.hero-kpis__hint {
  margin-top: 4px;
  font-size: $font-size-xs;
  line-height: 1.35;
  color: $color-text-soft;
}

@include media-max-lg {
  .hero-kpis {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hero-kpis__item {
    &:nth-child(odd) {
      border-left: 0;
    }

    &:nth-child(n + 3) {
      border-top: 1px solid $color-border;
    }
  }
}

@include media-max-sm {
  .hero-kpis__item {
    padding: 18px 16px;
  }

  .hero-kpis__icon {
    display: none;
  }

  .hero-kpis__value {
    padding-right: 0;
    font-size: 1.7rem;
  }

  .hero-kpis__label {
    font-size: $font-size-xs;
  }

  .hero-kpis__hint {
    display: none;
  }
}
</style>
