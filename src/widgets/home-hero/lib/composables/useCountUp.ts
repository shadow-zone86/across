import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue';
import { isClient, prefersReducedMotion } from '@/shared/lib/dom/env';
import { createTimeout, type Timer } from '@/shared/lib/dom/timers';
import { formatDecimal, formatNumber } from '@/shared/lib/format/formatNumber';

interface CountUpOptions {
  decimals?: number
  duration?: number
  delay?: number
}

export function useCountUp(target: number, options: CountUpOptions = {}): Ref<string> {
  const { decimals = 0, duration = 1500, delay = 0 } = options;
  const formatValue = (value: number): string => (
    decimals > 0 ? formatDecimal(value, decimals) : formatNumber(value)
  );
  const display = ref<string>(formatValue(target));
  let frameId = 0;
  let timer: Timer | null = null;

  onMounted((): void => {
    if (!isClient() || prefersReducedMotion()) {
      return;
    }

    display.value = formatValue(0);

    timer = createTimeout((): void => {
      const startedAt = performance.now();

      const tick = (now: number): void => {
        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = 1 - (1 - progress) ** 3;

        display.value = formatValue(target * eased);

        if (progress < 1) {
          frameId = window.requestAnimationFrame(tick);
        }
      };

      frameId = window.requestAnimationFrame(tick);
    }, delay);
  });

  onBeforeUnmount((): void => {
    timer?.clear();

    if (isClient() && frameId !== 0) {
      window.cancelAnimationFrame(frameId);
    }
  });

  return display;
}
