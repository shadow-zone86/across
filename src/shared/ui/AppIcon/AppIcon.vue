<template>
  <svg
    class="app-icon"
    :width="width"
    :height="height"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <use :href="`#icon-${name}`" />
  </svg>
</template>

<script setup lang="ts">
import type { IconName } from '@/shared/model/types';

interface Props {
  name: IconName
  width?: number
  height?: number
}

withDefaults(defineProps<Props>(), {
  width: 18,
  height: 18,
});
</script>

<style scoped lang="scss">
.app-icon {
  display: block;
  flex: none;
}
</style>
