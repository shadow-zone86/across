<template>
  <component
    :is="staticLogo ? 'div' : 'a'"
    class="app-logo"
    :class="{ 'app-logo--compact': compact }"
    :href="staticLogo ? undefined : href"
    :aria-label="staticLogo ? undefined : `${BRAND_NAME} — на главную`"
  >
    <span class="app-logo__mark" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id="app-logo-gradient" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0" stop-color="var(--color-accent-strong)" />
            <stop offset="0.55" stop-color="var(--color-accent)" />
            <stop offset="1" stop-color="var(--color-mint)" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="46" height="46" rx="14" fill="var(--color-navy)" stroke="var(--color-border-strong)" />
        <g stroke="url(#app-logo-gradient)" stroke-width="1.9">
          <ellipse cx="24" cy="24" rx="17" ry="7.2" />
          <ellipse cx="24" cy="24" rx="17" ry="7.2" transform="rotate(60 24 24)" />
          <ellipse cx="24" cy="24" rx="17" ry="7.2" transform="rotate(120 24 24)" />
        </g>
        <circle cx="24" cy="24" r="4.2" fill="url(#app-logo-gradient)" />
        <circle cx="40.5" cy="24" r="2.1" fill="var(--color-accent-strong)" />
      </svg>
    </span>
    <span class="app-logo__text">
      <span class="app-logo__name">{{ BRAND_NAME }}</span>
      <span class="app-logo__tagline">{{ BRAND_EYEBROW }}</span>
    </span>
  </component>
</template>

<script setup lang="ts">
import { BRAND_EYEBROW, BRAND_NAME } from '@/shared/config/site';

interface Props {
  href?: string
  compact?: boolean
  staticLogo?: boolean
}

withDefaults(defineProps<Props>(), {
  href: '#overview',
  compact: false,
  staticLogo: false,
});
</script>

<style scoped lang="scss">
.app-logo {
  @include inline-flex(row, flex-start, center, nowrap, 12px);

  color: $color-text-primary;

  &:focus-visible {
    @include focus-ring;

    border-radius: $radius-sm;
  }
}

.app-logo__mark {
  flex: none;
  width: 44px;
  height: 44px;

  svg {
    width: 100%;
    height: 100%;
  }
}

.app-logo__text {
  @include flex-col(flex-start, center, 2px);
}

.app-logo__name {
  font-size: 1.05rem;
  font-weight: $font-weight-bold;
  line-height: 1;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: $color-text-primary;
}

.app-logo__tagline {
  font-size: 0.5625rem;
  font-weight: $font-weight-bold;
  line-height: 1.2;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: $color-text-muted;
}

.app-logo--compact {
  .app-logo__tagline {
    display: none;
  }
}

@include media-max-sm {
  .app-logo__mark {
    width: 38px;
    height: 38px;
  }

  .app-logo__name {
    font-size: 0.9375rem;
  }

  .app-logo__tagline {
    font-size: 0.5rem;
  }
}
</style>
