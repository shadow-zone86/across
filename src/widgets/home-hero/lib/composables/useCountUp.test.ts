// @vitest-environment happy-dom
import { mount, type VueWrapper } from '@vue/test-utils';
import { defineComponent, h, type Ref } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useCountUp } from './useCountUp';

const envMocks = vi.hoisted(() => ({
  isClient: vi.fn<() => boolean>(),
  prefersReducedMotion: vi.fn<() => boolean>(),
}));

vi.mock('@/shared/lib/dom/env', () => envMocks);

let wrapper: VueWrapper | null = null;

function mountCountUp(target: number, options?: Parameters<typeof useCountUp>[1]): Ref<string> {
  let display!: Ref<string>;

  wrapper = mount(
    defineComponent({
      setup() {
        display = useCountUp(target, options);

        return () => h('div');
      },
    }),
  );

  return display;
}

function unmountCountUp(): void {
  wrapper?.unmount();
  wrapper = null;
}

describe('useCountUp', () => {
  let now = 0;
  let frameId = 0;
  let frames: Map<number, FrameRequestCallback>;
  let nowSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    envMocks.isClient.mockReturnValue(true);
    envMocks.prefersReducedMotion.mockReturnValue(false);

    frames = new Map();
    frameId = 0;
    now = 1000;
    nowSpy = vi.spyOn(performance, 'now').mockImplementation(() => now);

    vi.stubGlobal('requestAnimationFrame', vi.fn((callback: FrameRequestCallback) => {
      frameId += 1;
      frames.set(frameId, callback);
      return frameId;
    }));

    vi.stubGlobal('cancelAnimationFrame', vi.fn((id: number) => {
      frames.delete(id);
    }));
  });

  afterEach(() => {
    unmountCountUp();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    nowSpy.mockRestore();
  });

  function runFrame(timestamp: number): void {
    const entry = [...frames.entries()].at(-1);

    if (!entry) {
      throw new Error('Нет запланированного кадра');
    }

    frames.delete(entry[0]);
    entry[1](timestamp);
  }

  it('меняет значение от нуля до цели с задержкой и округлением', () => {
    const display = mountCountUp(100, { delay: 200, duration: 1000 });

    expect(display.value).toBe('0');

    vi.advanceTimersByTime(199);
    expect(frames.size).toBe(0);
    expect(display.value).toBe('0');

    vi.advanceTimersByTime(1);
    expect(frames.size).toBe(1);

    now = 1500;
    runFrame(1500);
    expect(display.value).toBe('88');
    expect(frames.size).toBe(1);

    now = 2000;
    runFrame(2000);
    expect(display.value).toBe('100');
    expect(frames.size).toBe(0);
  });

  it('форматирует дробные значения с запятой', () => {
    const display = mountCountUp(38, { decimals: 1, delay: 0, duration: 500 });

    vi.advanceTimersByTime(0);
    expect(display.value).toBe('0,0');

    runFrame(1250);
    expect(display.value).toBe('33,3');

    runFrame(1500);
    expect(display.value).toBe('38,0');
  });

  it('не запускает анимацию при prefers-reduced-motion', () => {
    envMocks.prefersReducedMotion.mockReturnValue(true);

    const display = mountCountUp(100, { delay: 100 });

    vi.advanceTimersByTime(500);
    expect(display.value).toBe('100');
    expect(frames.size).toBe(0);
    expect(window.requestAnimationFrame).not.toHaveBeenCalled();
  });

  it('не запускает анимацию вне браузера', () => {
    envMocks.isClient.mockReturnValue(false);

    const display = mountCountUp(100, { delay: 100 });

    vi.advanceTimersByTime(500);
    expect(display.value).toBe('100');
    expect(frames.size).toBe(0);
  });

  it('отменяет таймер и кадр при размонтировании', () => {
    mountCountUp(100, { delay: 100, duration: 500 });

    vi.advanceTimersByTime(100);
    expect(frames.size).toBe(1);

    const clearTimeoutSpy = vi.spyOn(window, 'clearTimeout');
    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame');

    unmountCountUp();

    expect(clearTimeoutSpy).toHaveBeenCalled();
    expect(cancelSpy).toHaveBeenCalled();
  });

  it('не отменяет кадр вне браузера при размонтировании', () => {
    mountCountUp(100, { delay: 100 });

    vi.advanceTimersByTime(100);
    envMocks.isClient.mockReturnValue(false);

    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame');

    unmountCountUp();

    expect(cancelSpy).not.toHaveBeenCalled();
  });
});
