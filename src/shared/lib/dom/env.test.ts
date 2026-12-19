// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { REDUCED_MOTION_QUERY } from '@/shared/config/site';
import { isClient, matchesMedia, prefersReducedMotion } from './env';

const originalMatchMedia = window.matchMedia;

describe('env', () => {
  afterEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: originalMatchMedia,
    });
    vi.restoreAllMocks();
  });

  it('определяет клиентское окружение при наличии window', () => {
    expect(isClient()).toBe(true);
  });

  it('возвращает результат media-запроса браузера', () => {
    const matchMedia = vi.fn(() => ({ matches: true }) as MediaQueryList);

    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: matchMedia,
    });

    expect(matchesMedia('(min-width: 768px)')).toBe(true);
    expect(matchMedia).toHaveBeenCalledWith('(min-width: 768px)');
  });

  it('возвращает false, если matchMedia недоступен', () => {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: undefined,
    });

    expect(matchesMedia('(min-width: 768px)')).toBe(false);
  });

  it('проверяет prefers-reduced-motion через media-запрос', () => {
    const matchMedia = vi.fn(() => ({ matches: true }) as MediaQueryList);

    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: matchMedia,
    });

    expect(prefersReducedMotion()).toBe(true);
    expect(matchMedia).toHaveBeenCalledWith(REDUCED_MOTION_QUERY);
  });
});
