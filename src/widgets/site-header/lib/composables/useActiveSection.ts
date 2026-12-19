import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue';
import { isClient } from '@/shared/lib/dom/env';

export function useActiveSection(sectionIds: readonly string[]): Ref<string> {
  const activeSection = ref<string>(sectionIds[0] ?? 'overview');
  let observer: IntersectionObserver | null = null;

  onMounted((): void => {
    if (!isClient() || !('IntersectionObserver' in window)) {
      return;
    }

    const visible = new Map<string, number>();

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;

          if (entry.isIntersecting) {
            visible.set(id, entry.intersectionRatio);
          } else {
            visible.delete(id);
          }
        }

        const best = [...visible.entries()].sort((a, b) => b[1] - a[1])[0];

        if (best) {
          activeSection.value = best[0];
        }
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
    );

    for (const id of sectionIds) {
      const element = document.getElementById(id);

      if (element) {
        observer.observe(element);
      }
    }
  });

  onBeforeUnmount((): void => {
    observer?.disconnect();
    observer = null;
  });

  return activeSection;
}
