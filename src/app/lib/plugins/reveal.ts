import type { ObjectDirective } from 'vue';
import {
  REVEAL_DATA_ATTR,
  REVEAL_DELAY_CSS_VAR,
  REVEAL_DELAY_LIMIT,
  REVEAL_DELAY_STEP,
  REVEAL_DELAY_UNIT,
  REVEAL_ROOT_MARGIN,
  REVEAL_STATE_HIDDEN,
  REVEAL_STATE_VISIBLE,
  REVEAL_THRESHOLD,
  REVEAL_VIEWPORT_RATIO,
} from '@/app/config/constants';
import { isClient, prefersReducedMotion } from '@/shared/lib/dom/env';

declare module 'vue' {
  interface GlobalDirectives {
    vReveal: ObjectDirective<HTMLElement>
  }
}

let observer: IntersectionObserver | null = null;

function revealObserver(): IntersectionObserver {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          const element = entry.target as HTMLElement;
          element.dataset[REVEAL_DATA_ATTR] = REVEAL_STATE_VISIBLE;
          observer?.unobserve(element);
        }
      },
      { threshold: REVEAL_THRESHOLD, rootMargin: REVEAL_ROOT_MARGIN },
    );
  }

  return observer;
}

export const vReveal: ObjectDirective<HTMLElement> = {
  mounted(element: HTMLElement): void {
    if (!isClient() || prefersReducedMotion()) {
      return;
    }

    if (element.getBoundingClientRect().top < window.innerHeight * REVEAL_VIEWPORT_RATIO) {
      return;
    }

    const siblings = element.parentElement ? Array.from(element.parentElement.children) : [];
    const index = Math.max(siblings.indexOf(element), 0);
    const delay = Math.min(index * REVEAL_DELAY_STEP, REVEAL_DELAY_LIMIT);
    element.style.setProperty(REVEAL_DELAY_CSS_VAR, `${delay}${REVEAL_DELAY_UNIT}`);
    element.dataset[REVEAL_DATA_ATTR] = REVEAL_STATE_HIDDEN;

    revealObserver().observe(element);
  },

  unmounted(element: HTMLElement): void {
    observer?.unobserve(element);
  },
};

export default defineNuxtPlugin((nuxtApp): void => {
  nuxtApp.vueApp.directive('reveal', vReveal);
});
