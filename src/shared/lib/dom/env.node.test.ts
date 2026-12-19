import { describe, expect, it } from 'vitest';
import { isClient, matchesMedia, prefersReducedMotion } from './env';

describe('env вне браузера', () => {
  it('сообщает об отсутствии клиента и возвращает false для медиа-запросов', () => {
    expect(isClient()).toBe(false);
    expect(matchesMedia('(min-width: 768px)')).toBe(false);
    expect(prefersReducedMotion()).toBe(false);
  });
});
