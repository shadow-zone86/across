import { describe, expect, it, vi } from 'vitest';
import { createTimeout } from './timers';

describe('createTimeout вне браузера', () => {
  it('возвращает безопасную заглушку без вызова обратного вызова', () => {
    const callback = vi.fn();
    const timer = createTimeout(callback, 100);

    expect(() => timer.clear()).not.toThrow();
    expect(callback).not.toHaveBeenCalled();
  });
});
