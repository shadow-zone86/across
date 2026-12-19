<template>
  <span
    class="project-status-badge"
    :class="[`project-status-badge--${size}`, `project-status-badge--${status}`]"
    :style="{ '--status-color': meta.color }"
  >
    <span class="project-status-badge__dot" aria-hidden="true" />
    {{ meta.label }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { PROJECT_STATUS_META } from '../../config/constants';
import type { ProjectStatusMeta } from '../../model/interfaces';
import type { ProjectStatus } from '../../model/types';

interface Props {
  status: ProjectStatus
  size?: 'sm' | 'md'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
});

const meta = computed<ProjectStatusMeta>(() => PROJECT_STATUS_META[props.status]);
</script>

<style scoped lang="scss">
.project-status-badge {
  @include inline-flex(row, flex-start, center, nowrap, 7px);

  padding: 7px 11px;
  font-size: $font-size-2xs;
  font-weight: $font-weight-bold;
  line-height: 1;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--status-color);
  background: $color-glass-strong;
  border: 1px solid $color-border-strong;
  border-radius: $radius-pill;
  backdrop-filter: blur(10px);
}

.project-status-badge__dot {
  flex: none;
  width: 7px;
  height: 7px;
  background: var(--status-color);
  border-radius: $radius-round;
  box-shadow: 0 0 10px var(--status-color);
}

.project-status-badge--sm {
  padding: 5px 9px;
  font-size: 0.625rem;
}
</style>
