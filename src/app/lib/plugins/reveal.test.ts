// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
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

const envMocks = vi.hoisted(() => ({
  isClient: vi.fn<() => boolean>(),
  prefersReducedMotion: vi.fn<() => boolean>(),
}));

vi.mock('@/shared/lib/dom/env', () => envMocks);

class MockIntersectionObserver {
  static instances: MockIntersectionObserver[] = [];

  readonly root = null;
  readonly rootMargin: string;
  readonly thresholds: readonly number[];

  readonly observe = vi.fn();
  readonly unobserve = vi.fn();
  readonly disconnect = vi.fn();
  readonly takeRecords = vi.fn(() => []);

  constructor(
    private readonly callback: IntersectionObserverCallback,
    readonly options?: IntersectionObserverInit,
  ) {
    this.rootMargin = options?.rootMargin ?? '0px';
    this.thresholds = options?.threshold === undefined
      ? [0]
      : Array.isArray(options.threshold)
        ? options.threshold
        : [options.threshold];

    MockIntersectionObserver.instances.push(this);
  }

  trigger(entries: Array<Partial<IntersectionObserverEntry>>): void {
    this.callback(
      entries as IntersectionObserverEntry[],
      this as unknown as IntersectionObserver,
    );
  }
}

const VIEWPORT_HEIGHT = 1000;
const VISIBLE_BOUNDARY = VIEWPORT_HEIGHT * REVEAL_VIEWPORT_RATIO;

interface RevealDirectiveHooks {
  mounted?: (element: HTMLElement) => void
  unmounted?: (element: HTMLElement) => void
}

type RevealModule = typeof import('./reveal');

let revealModule: RevealModule;
let directive: RevealDirectiveHooks;

function setRect(element: HTMLElement, top: number): void {
  element.getBoundingClientRect = () => ({
    x: 0,
    y: top,
    top,
    left: 0,
    right: 100,
    bottom: top + 100,
    width: 100,
    height: 100,
    toJSON: () => ({}),
  }) as DOMRect;
}

function createElement(top: number): HTMLElement {
  const element = document.createElement('div');

  document.body.append(element);
  setRect(element, top);

  return element;
}

function mount(element: HTMLElement): void {
  directive.mounted?.(element);
}

function unmount(element: HTMLElement): void {
  directive.unmounted?.(element);
}

describe('vReveal', () => {
  beforeEach(async () => {
    vi.resetModules();
    vi.clearAllMocks();
    MockIntersectionObserver.instances = [];
    envMocks.isClient.mockReturnValue(true);
    envMocks.prefersReducedMotion.mockReturnValue(false);
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    vi.stubGlobal('defineNuxtPlugin', (plugin: unknown) => plugin);
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      value: VIEWPORT_HEIGHT,
    });
    document.body.innerHTML = '';

    revealModule = await import('./reveal');
    directive = revealModule.vReveal as unknown as RevealDirectiveHooks;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  it('плагин регистрирует директиву reveal', () => {
    const registerDirective = vi.fn();
    const plugin = revealModule.default as unknown as (nuxtApp: {
      vueApp: { directive: typeof registerDirective }
    }) => void;

    plugin({ vueApp: { directive: registerDirective } });

    expect(registerDirective).toHaveBeenCalledTimes(1);
    expect(registerDirective).toHaveBeenCalledWith('reveal', revealModule.vReveal);
  });

  it('скрывает элемент ниже вьюпорта, задаёт задержку по индексу и наблюдает за ним', () => {
    const first = document.createElement('span');
    const second = document.createElement('span');
    const target = document.createElement('div');

    document.body.append(first, second, target);
    setRect(target, VIEWPORT_HEIGHT);

    mount(target);

    expect(target.dataset[REVEAL_DATA_ATTR]).toBe(REVEAL_STATE_HIDDEN);
    expect(target.style.getPropertyValue(REVEAL_DELAY_CSS_VAR)).toBe(
      `${2 * REVEAL_DELAY_STEP}${REVEAL_DELAY_UNIT}`,
    );
    expect(MockIntersectionObserver.instances).toHaveLength(1);

    const observer = MockIntersectionObserver.instances[0]!;

    expect(observer.options).toEqual({
      threshold: REVEAL_THRESHOLD,
      rootMargin: REVEAL_ROOT_MARGIN,
    });
    expect(observer.observe).toHaveBeenCalledTimes(1);
    expect(observer.observe).toHaveBeenCalledWith(target);
  });

  it('ограничивает максимальную задержку и переиспользует общий observer', () => {
    for (let index = 0; index < 10; index += 1) {
      document.body.append(document.createElement('span'));
    }

    const lastChild = createElement(VIEWPORT_HEIGHT);

    mount(lastChild);

    expect(lastChild.style.getPropertyValue(REVEAL_DELAY_CSS_VAR)).toBe(
      `${REVEAL_DELAY_LIMIT}${REVEAL_DELAY_UNIT}`,
    );
    expect(MockIntersectionObserver.instances).toHaveLength(1);

    const container = document.createElement('section');
    const sibling = document.createElement('span');
    const target = document.createElement('div');

    container.append(sibling);
    setRect(target, VIEWPORT_HEIGHT);
    container.append(target);
    document.body.append(container);

    mount(target);

    const observer = MockIntersectionObserver.instances[0]!;

    expect(target.style.getPropertyValue(REVEAL_DELAY_CSS_VAR)).toBe(
      `${REVEAL_DELAY_STEP}${REVEAL_DELAY_UNIT}`,
    );
    expect(MockIntersectionObserver.instances).toHaveLength(1);
    expect(observer.observe).toHaveBeenCalledTimes(2);
    expect(observer.observe).toHaveBeenNthCalledWith(1, lastChild);
    expect(observer.observe).toHaveBeenNthCalledWith(2, target);
  });

  it('не прячет элемент, который уже виден при загрузке', () => {
    const target = createElement(VISIBLE_BOUNDARY - 1);

    mount(target);

    expect(target.dataset[REVEAL_DATA_ATTR]).toBeUndefined();
    expect(target.style.getPropertyValue(REVEAL_DELAY_CSS_VAR)).toBe('');
    expect(MockIntersectionObserver.instances).toHaveLength(0);
  });

  it('прячет элемент ровно на границе видимой области', () => {
    const target = createElement(VISIBLE_BOUNDARY);

    mount(target);

    expect(target.dataset[REVEAL_DATA_ATTR]).toBe(REVEAL_STATE_HIDDEN);
    expect(target.style.getPropertyValue(REVEAL_DELAY_CSS_VAR)).toBe(`0${REVEAL_DELAY_UNIT}`);
  });

  it('не запускает появление при prefers-reduced-motion', () => {
    envMocks.prefersReducedMotion.mockReturnValue(true);

    const target = createElement(VIEWPORT_HEIGHT);

    mount(target);

    expect(target.dataset[REVEAL_DATA_ATTR]).toBeUndefined();
    expect(MockIntersectionObserver.instances).toHaveLength(0);
  });

  it('ничего не делает на сервере, где нет window', () => {
    envMocks.isClient.mockReturnValue(false);

    const target = createElement(VIEWPORT_HEIGHT);

    mount(target);

    expect(target.dataset[REVEAL_DATA_ATTR]).toBeUndefined();
    expect(target.style.getPropertyValue(REVEAL_DELAY_CSS_VAR)).toBe('');
    expect(MockIntersectionObserver.instances).toHaveLength(0);
  });

  it('задаёт нулевую задержку элементу без родителя', () => {
    const target = document.createElement('div');

    setRect(target, VIEWPORT_HEIGHT);

    mount(target);

    expect(target.parentElement).toBeNull();
    expect(target.dataset[REVEAL_DATA_ATTR]).toBe(REVEAL_STATE_HIDDEN);
    expect(target.style.getPropertyValue(REVEAL_DELAY_CSS_VAR)).toBe(`0${REVEAL_DELAY_UNIT}`);
    expect(MockIntersectionObserver.instances[0]?.observe).toHaveBeenCalledWith(target);
  });

  it('считает индекс нулевым, если элемент не найден среди детей родителя', () => {
    const target = document.createElement('div');
    const fakeParent = { children: [] as Element[] } as unknown as HTMLElement;

    setRect(target, VIEWPORT_HEIGHT);
    Object.defineProperty(target, 'parentElement', {
      configurable: true,
      get: () => fakeParent,
    });

    mount(target);

    expect(target.dataset[REVEAL_DATA_ATTR]).toBe(REVEAL_STATE_HIDDEN);
    expect(target.style.getPropertyValue(REVEAL_DELAY_CSS_VAR)).toBe(`0${REVEAL_DELAY_UNIT}`);
  });

  it('раскрывает пересекшийся элемент, снимает наблюдение и игнорирует остальные записи', () => {
    const target = createElement(VIEWPORT_HEIGHT);
    const other = createElement(VIEWPORT_HEIGHT);

    mount(target);
    mount(other);

    const observer = MockIntersectionObserver.instances[0]!;

    observer.trigger([{ isIntersecting: false, target: other }]);

    expect(other.dataset[REVEAL_DATA_ATTR]).toBe(REVEAL_STATE_HIDDEN);
    expect(observer.unobserve).not.toHaveBeenCalled();

    observer.trigger([{ isIntersecting: true, target }]);

    expect(target.dataset[REVEAL_DATA_ATTR]).toBe(REVEAL_STATE_VISIBLE);
    expect(observer.unobserve).toHaveBeenCalledTimes(1);
    expect(observer.unobserve).toHaveBeenCalledWith(target);
  });

  it('при размонтировании снимает наблюдение и безопасен до создания observer', () => {
    const first = createElement(VIEWPORT_HEIGHT);

    expect(() => unmount(first)).not.toThrow();
    expect(MockIntersectionObserver.instances).toHaveLength(0);

    const target = createElement(VIEWPORT_HEIGHT);

    mount(target);
    unmount(target);

    expect(MockIntersectionObserver.instances).toHaveLength(1);
    expect(MockIntersectionObserver.instances[0]?.unobserve).toHaveBeenCalledTimes(1);
    expect(MockIntersectionObserver.instances[0]?.unobserve).toHaveBeenCalledWith(target);
  });
});
