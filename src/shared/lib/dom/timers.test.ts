// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createTimeout } from './timers';

describe('createTimeout', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('вызывает колбэк один раз через задержку', () => {
    vi.useFakeTimers();

    const callback = vi.fn();

    createTimeout(callback, 300);
    vi.advanceTimersByTime(299);
    expect(callback).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(callback).toHaveBeenCalledTimes(1);
  });

  it('отменяет вызов через clear', () => {
    vi.useFakeTimers();

    const callback = vi.fn();
    const timer = createTimeout(callback, 100);

    timer.clear();
    vi.advanceTimersByTime(500);
    expect(callback).not.toHaveBeenCalled();
  });
});
