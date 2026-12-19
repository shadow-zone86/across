<template>
  <header class="app-section-header">
    <div class="app-section-header__top">
      <p class="app-section-header__eyebrow">
        <span v-if="index" class="app-section-header__index">{{ index }}</span>
        <span class="app-section-header__eyebrow-text">{{ eyebrow }}</span>
      </p>
      <div v-if="$slots.actions" class="app-section-header__actions">
        <slot name="actions" />
      </div>
    </div>
    <div class="app-section-header__main">
      <h2 class="app-section-header__title">
        <slot name="title">{{ title }}</slot>
      </h2>
      <p v-if="description" class="app-section-header__description">
        {{ description }}
      </p>
    </div>
  </header>
</template>

<script setup lang="ts">
interface Props {
  index?: string
  eyebrow: string
  title?: string
  description?: string
}

withDefaults(defineProps<Props>(), {
  index: '',
  title: '',
  description: '',
});
</script>

<style scoped lang="scss">
.app-section-header {
  @include flex-col(stretch, flex-start, $spacing-lg);

  margin-bottom: clamp(32px, 5vw, 56px);
}

.app-section-header__top {
  @include flex-between(flex-end, $spacing-lg);

  flex-wrap: wrap;
}

.app-section-header__eyebrow {
  @include inline-flex(row, flex-start, center, nowrap, 12px);
  @include eyebrow;
}

.app-section-header__index {
  @include inline-flex(row, center, center, nowrap, 0);

  min-width: 34px;
  height: 26px;
  padding: 0 9px;
  font-size: $font-size-2xs;
  letter-spacing: 0.08em;
  color: $color-accent-strong;
  background: $color-accent-08;
  border: 1px solid $color-border-accent;
  border-radius: $radius-pill;
}

.app-section-header__actions {
  @include flex-row(center, flex-end, $spacing-sm);

  flex-wrap: wrap;
}

.app-section-header__main {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.65fr);
  gap: $spacing-xl;
  align-items: end;
}

.app-section-header__title {
  font-size: $font-size-fluid-title;
  font-weight: $font-weight-bold;
  line-height: 1.04;
  letter-spacing: -0.01em;
  color: $color-text-primary;
  text-wrap: balance;
}

.app-section-header__description {
  padding-bottom: 4px;
  font-size: $font-size-fluid-lead;
  line-height: 1.55;
  color: $color-text-muted;
}

@include media-max-lg {
  .app-section-header__main {
    grid-template-columns: 1fr;
    gap: $spacing-md;
  }

  .app-section-header__description {
    max-width: 720px;
  }
}

@include media-max-md {
  .app-section-header__top {
    align-items: flex-start;
  }

  .app-section-header__actions {
    width: 100%;
    justify-content: flex-start;
  }
}
</style>
