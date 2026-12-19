<template>
  <div
    class="project-progress"
    :class="[`project-progress--${size}`, { 'project-progress--muted': muted }]"
    :style="progressStyle"
  >
    <div class="project-progress__head">
      <span class="project-progress__label">{{ label }}</span>
      <span class="project-progress__value">{{ displayValue }}</span>
    </div>
    <div
      class="project-progress__track"
      role="progressbar"
      :aria-label="ariaLabel"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-valuenow="clampedValue"
    >
      <span class="project-progress__fill" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, type CSSProperties } from 'vue';

interface Props {
  value: number
  color?: string
  label?: string
  valueLabel?: string
  ariaLabel?: string
  size?: 'sm' | 'md'
  muted?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  color: 'var(--color-accent-strong)',
  label: 'Готовность',
  valueLabel: '',
  ariaLabel: 'Готовность проекта',
  size: 'md',
  muted: false,
});

const clampedValue = computed<number>(() => Math.min(100, Math.max(0, Math.round(props.value))));
const displayValue = computed<string>(() => props.valueLabel || `${clampedValue.value}%`);

const progressStyle = computed<CSSProperties>(() => ({
  '--progress-value': `${clampedValue.value}%`,
  '--progress-color': props.color,
}));
</script>

<style scoped lang="scss">
.project-progress {
  @include flex-col(stretch, flex-start, 10px);

  width: 100%;
}

.project-progress__head {
  @include flex-between(center, $spacing-sm);
}

.project-progress__label {
  font-size: $font-size-xs;
  font-weight: $font-weight-medium;
  line-height: 1.2;
  color: $color-text-muted;
}

.project-progress__value {
  font-size: $font-size-sm;
  font-weight: $font-weight-bold;
  line-height: 1.2;
  color: $color-text-primary;
  font-variant-numeric: tabular-nums;
}

.project-progress__track {
  position: relative;
  height: 8px;
  overflow: hidden;
  background: $color-white-08;
  border-radius: $radius-pill;
}

.project-progress__fill {
  display: block;
  width: var(--progress-value);
  height: 100%;
  background: linear-gradient(90deg, var(--progress-color), $color-accent-strong);
  border-radius: inherit;
  box-shadow: 0 0 14px var(--progress-color);
  transition: width 900ms $ease-standard;
}

.project-progress--sm {
  gap: 8px;

  .project-progress__track {
    height: 6px;
  }
}

.project-progress--muted {
  .project-progress__fill {
    background: var(--progress-color);
    box-shadow: none;
  }
}
</style>
