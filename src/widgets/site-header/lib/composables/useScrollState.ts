import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue';
import { isClient } from '@/shared/lib/dom/env';

const SCROLLED_THRESHOLD = 24;

export interface ScrollState {
  isScrolled: Ref<boolean>
  progress: Ref<number>
}

export function useScrollState(): ScrollState {
  const isScrolled = ref<boolean>(false);
  const progress = ref<number>(0);
  let frameId = 0;

  function update(): void {
    const scrollTop = window.scrollY;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;

    isScrolled.value = scrollTop > SCROLLED_THRESHOLD;
    progress.value = scrollable > 0 ? Math.min(1, Math.max(0, scrollTop / scrollable)) : 0;
    frameId = 0;
  }

  function onScroll(): void {
    if (frameId !== 0) {
      return;
    }

    frameId = window.requestAnimationFrame(update);
  }

  onMounted((): void => {
    if (!isClient()) {
      return;
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  });

  onBeforeUnmount((): void => {
    if (!isClient()) {
      return;
    }

    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);

    if (frameId !== 0) {
      window.cancelAnimationFrame(frameId);
    }
  });

  return { isScrolled, progress };
}
