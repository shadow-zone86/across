// @vitest-environment happy-dom
import { mount, type VueWrapper } from '@vue/test-utils';
import { defineComponent, h } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useScrollState, type ScrollState } from './useScrollState';

const envMocks = vi.hoisted(() => ({
  isClient: vi.fn<() => boolean>(),
}));

vi.mock('@/shared/lib/dom/env', () => envMocks);

let wrapper: VueWrapper | null = null;

function mountScrollState(): ScrollState {
  let state!: ScrollState;

  wrapper = mount(
    defineComponent({
      setup() {
        state = useScrollState();

        return () => h('div');
      },
    }),
  );

  return state;
}

function unmountScrollState(): void {
  wrapper?.unmount();
  wrapper = null;
}

function setViewport(scrollY: number, innerHeight: number, scrollHeight: number): void {
  Object.defineProperty(window, 'scrollY', {
    configurable: true,
    value: scrollY,
  });
  Object.defineProperty(window, 'innerHeight', {
    configurable: true,
    value: innerHeight,
  });
  Object.defineProperty(document.documentElement, 'scrollHeight', {
    configurable: true,
    value: scrollHeight,
  });
}

describe('useScrollState', () => {
  let frameId = 0;
  let frames: Map<number, FrameRequestCallback>;
  let requestFrame: ReturnType<typeof vi.fn>;
  let cancelFrame: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.clearAllMocks();
    envMocks.isClient.mockReturnValue(true);
    frames = new Map();
    frameId = 0;
    requestFrame = vi.fn((callback: FrameRequestCallback) => {
      frameId += 1;
      frames.set(frameId, callback);
      return frameId;
    });
    cancelFrame = vi.fn((id: number) => {
      frames.delete(id);
    });
    vi.stubGlobal('requestAnimationFrame', requestFrame);
    vi.stubGlobal('cancelAnimationFrame', cancelFrame);
  });

  afterEach(() => {
    unmountScrollState();
    vi.unstubAllGlobals();
  });

  function runLastFrame(): void {
    const entry = [...frames.entries()].at(-1);

    if (!entry) {
      throw new Error('Нет запланированного кадра');
    }

    frames.delete(entry[0]);
    entry[1](0);
  }

  it('обновляет состояние сразу после монтирования', () => {
    setViewport(100, 500, 1500);

    const state = mountScrollState();

    expect(state.isScrolled.value).toBe(true);
    expect(state.progress.value).toBe(0.1);
    expect(requestFrame).not.toHaveBeenCalled();
  });

  it('обновляет состояние по scroll через requestAnimationFrame и объединяет частые события', () => {
    setViewport(0, 500, 1500);

    const state = mountScrollState();

    expect(state.isScrolled.value).toBe(false);
    expect(state.progress.value).toBe(0);

    setViewport(24, 500, 1500);
    window.dispatchEvent(new Event('scroll'));
    window.dispatchEvent(new Event('scroll'));
    window.dispatchEvent(new Event('resize'));

    expect(requestFrame).toHaveBeenCalledTimes(1);

    runLastFrame();

    expect(state.isScrolled.value).toBe(false);
    expect(state.progress.value).toBeCloseTo(0.024);

    setViewport(25, 500, 1500);
    window.dispatchEvent(new Event('scroll'));
    runLastFrame();
    expect(state.isScrolled.value).toBe(true);
  });

  it('ограничивает прогресс диапазоном от 0 до 1 и обрабатывает нулевую высоту прокрутки', () => {
    setViewport(0, 500, 1500);

    const state = mountScrollState();

    setViewport(2000, 500, 1500);
    window.dispatchEvent(new Event('scroll'));
    runLastFrame();
    expect(state.progress.value).toBe(1);

    setViewport(-100, 500, 1500);
    window.dispatchEvent(new Event('scroll'));
    runLastFrame();
    expect(state.progress.value).toBe(0);

    setViewport(100, 500, 500);
    window.dispatchEvent(new Event('scroll'));
    runLastFrame();
    expect(state.progress.value).toBe(0);
  });

  it('снимает слушатели и отменяет запланированный кадр при размонтировании', () => {
    setViewport(0, 500, 1500);

    mountScrollState();

    setViewport(100, 500, 1500);
    window.dispatchEvent(new Event('scroll'));
    expect(frames.size).toBe(1);

    unmountScrollState();

    expect(cancelFrame).toHaveBeenCalledTimes(1);

    window.dispatchEvent(new Event('scroll'));
    expect(requestFrame).toHaveBeenCalledTimes(1);
  });

  it('не отменяет кадр, если он не запланирован', () => {
    setViewport(0, 500, 1500);

    mountScrollState();
    unmountScrollState();

    expect(cancelFrame).not.toHaveBeenCalled();
  });

  it('ничего не делает вне браузера', () => {
    envMocks.isClient.mockReturnValue(false);
    setViewport(100, 500, 1500);

    const state = mountScrollState();

    expect(state.isScrolled.value).toBe(false);
    expect(state.progress.value).toBe(0);
    expect(requestFrame).not.toHaveBeenCalled();

    window.dispatchEvent(new Event('scroll'));
    expect(requestFrame).not.toHaveBeenCalled();

    expect(() => unmountScrollState()).not.toThrow();
  });
});
