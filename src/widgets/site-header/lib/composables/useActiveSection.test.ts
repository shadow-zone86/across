// @vitest-environment happy-dom
import { mount, type VueWrapper } from '@vue/test-utils';
import { defineComponent, h, type Ref } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useActiveSection } from './useActiveSection';

const envMocks = vi.hoisted(() => ({
  isClient: vi.fn<() => boolean>(),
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
    this.callback(entries as IntersectionObserverEntry[], this as unknown as IntersectionObserver);
  }
}

let wrapper: VueWrapper | null = null;

function mountActiveSection(sectionIds: readonly string[]): Ref<string> {
  let active!: Ref<string>;

  wrapper = mount(
    defineComponent({
      setup() {
        active = useActiveSection(sectionIds);

        return () => h('div');
      },
    }),
  );

  return active;
}

function unmountActiveSection(): void {
  wrapper?.unmount();
  wrapper = null;
}

describe('useActiveSection', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    MockIntersectionObserver.instances = [];
    envMocks.isClient.mockReturnValue(true);
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    document.body.innerHTML = '';
  });

  afterEach(() => {
    unmountActiveSection();
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  it('возвращает overview по умолчанию для пустого списка секций', () => {
    const active = mountActiveSection([]);

    expect(active.value).toBe('overview');
    expect(MockIntersectionObserver.instances).toHaveLength(1);
    expect(MockIntersectionObserver.instances[0]?.observe).not.toHaveBeenCalled();
  });

  it('начинает с первой секции и наблюдает только существующие элементы', () => {
    const existing = document.createElement('section');

    existing.id = 'map';
    document.body.append(existing);

    const active = mountActiveSection(['overview', 'map']);

    expect(active.value).toBe('overview');

    const observer = MockIntersectionObserver.instances[0]!;

    expect(observer.options).toEqual({
      rootMargin: '-38% 0px -48% 0px',
      threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
    });
    expect(observer.observe).toHaveBeenCalledTimes(1);
    expect(observer.observe).toHaveBeenCalledWith(existing);
  });

  it('выбирает самую видимую пересекающуюся секцию и откатывается при уходе', () => {
    const first = document.createElement('section');
    const second = document.createElement('section');

    first.id = 'overview';
    second.id = 'map';
    document.body.append(first, second);

    const active = mountActiveSection(['overview', 'map']);
    const observer = MockIntersectionObserver.instances[0]!;

    observer.trigger([
      { target: first, isIntersecting: true, intersectionRatio: 0.25 },
      { target: second, isIntersecting: true, intersectionRatio: 0.75 },
    ]);
    expect(active.value).toBe('map');

    observer.trigger([{ target: second, isIntersecting: false, intersectionRatio: 0 }]);
    expect(active.value).toBe('overview');

    observer.trigger([{ target: first, isIntersecting: false, intersectionRatio: 0 }]);
    expect(active.value).toBe('overview');
  });

  it('отключает observer при размонтировании', () => {
    mountActiveSection(['overview']);

    const observer = MockIntersectionObserver.instances[0]!;

    unmountActiveSection();

    expect(observer.disconnect).toHaveBeenCalledTimes(1);
  });

  it('не запускает наблюдение вне браузера', () => {
    envMocks.isClient.mockReturnValue(false);

    const active = mountActiveSection(['overview']);

    expect(active.value).toBe('overview');
    expect(MockIntersectionObserver.instances).toHaveLength(0);
  });

  it('не запускает наблюдение, если IntersectionObserver недоступен', () => {
    Reflect.deleteProperty(window, 'IntersectionObserver');

    const active = mountActiveSection(['overview']);

    expect(active.value).toBe('overview');
    expect(MockIntersectionObserver.instances).toHaveLength(0);
  });

  it('не падает при размонтировании без observer', () => {
    envMocks.isClient.mockReturnValue(false);
    mountActiveSection(['overview']);

    expect(() => unmountActiveSection()).not.toThrow();
  });
});
