<template>
  <span class="hero-kpi-value">{{ display }}</span>
</template>

<script setup lang="ts">
import { useCountUp } from '../../lib/composables/useCountUp';

interface Props {
  target: number
  decimals?: number
  delay?: number
}

const props = withDefaults(defineProps<Props>(), {
  decimals: 0,
  delay: 0,
});

const display = useCountUp(props.target, {
  decimals: props.decimals,
  delay: props.delay,
});
</script>

<style scoped lang="scss">
.hero-kpi-value {
  font-variant-numeric: tabular-nums;
}
</style>
