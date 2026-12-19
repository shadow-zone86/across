import { isClient, prefersReducedMotion } from './env';

export function scrollToSection(id: string): void {
  if (!isClient()) {
    return;
  }

  const element = document.getElementById(id);

  if (!element) {
    return;
  }

  element.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
}
