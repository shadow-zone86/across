<template>
  <div class="tech-ticker" aria-hidden="true">
    <div class="tech-ticker__track">
      <span v-for="(item, index) in doubledItems" :key="`${item}-${index}`" class="tech-ticker__item">
        {{ item }}
        <span class="tech-ticker__star">✦</span>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { TECH_TICKER_ITEMS } from '../../config/constants';

const doubledItems = computed<string[]>(() => [...TECH_TICKER_ITEMS, ...TECH_TICKER_ITEMS]);
</script>

<style scoped lang="scss">
.tech-ticker {
  position: relative;
  width: 100%;
  padding: 18px 0;
  margin-bottom: clamp(48px, 6vw, 80px);
  overflow: hidden;
  border-top: 1px solid $color-border;
  border-bottom: 1px solid $color-border;
  mask-image: linear-gradient(90deg, transparent 0%, $color-bg-deep 8%, $color-bg-deep 92%, transparent 100%);
}

.tech-ticker__track {
  @include inline-flex(row, flex-start, center, nowrap, 0);

  width: max-content;
  animation: ticker-scroll 38s linear infinite;
}

.tech-ticker__item {
  @include inline-flex(row, flex-start, center, nowrap, 28px);

  padding-right: 28px;
  font-size: clamp(1.1rem, 2vw, 1.65rem);
  font-weight: $font-weight-bold;
  line-height: 1;
  letter-spacing: 0.06em;
  color: $color-text-soft;
  text-transform: uppercase;
  white-space: nowrap;
}

.tech-ticker__star {
  font-size: 0.8em;
  color: $color-accent-strong;
}

@keyframes ticker-scroll {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-50%);
  }
}

@include motion-reduce {
  .tech-ticker__track {
    animation: none;
  }
}
</style>
