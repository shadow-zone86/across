// @vitest-environment happy-dom
import { mount, type VueWrapper } from '@vue/test-utils';
import { defineComponent, h, ref, type Ref } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useDismissable } from './useDismissable';

const envMocks = vi.hoisted(() => ({
  isClient: vi.fn<() => boolean>(),
}));

vi.mock('./env', () => envMocks);

interface MountOptions {
  onDismiss: () => void
  container?: Ref<HTMLElement | null>
  escape?: boolean
}

let wrapper: VueWrapper | null = null;

function mountDismissable(options: MountOptions): void {
  wrapper = mount(
    defineComponent({
      setup() {
        useDismissable({
          onDismiss: options.onDismiss,
          container: options.container,
          escape: options.escape,
        });

        return () => h('div');
      },
    }),
    { attachTo: document.body },
  );
}

function unmountDismissable(): void {
  wrapper?.unmount();
  wrapper = null;
}

function clickOn(element: Element): void {
  element.dispatchEvent(new MouseEvent('click', { bubbles: true }));
}

describe('useDismissable', () => {
  beforeEach(() => {
    envMocks.isClient.mockReturnValue(true);
    document.body.innerHTML = '';
  });

  afterEach(() => {
    unmountDismissable();
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('закрывает по клику вне контейнера и по Escape, игнорируя клики внутри', () => {
    const containerElement = document.createElement('div');
    const inside = document.createElement('button');
    const outside = document.createElement('div');

    containerElement.append(inside);
    document.body.append(containerElement, outside);

    const onDismiss = vi.fn();

    mountDismissable({
      onDismiss,
      container: ref<HTMLElement | null>(containerElement),
    });

    clickOn(inside);
    expect(onDismiss).not.toHaveBeenCalled();

    clickOn(outside);
    expect(onDismiss).toHaveBeenCalledTimes(1);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    expect(onDismiss).toHaveBeenCalledTimes(1);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(onDismiss).toHaveBeenCalledTimes(2);
  });

  it('игнорирует клики без контейнера и без цели события', () => {
    const onDismiss = vi.fn();

    mountDismissable({ onDismiss });
    clickOn(document.body);
    expect(onDismiss).not.toHaveBeenCalled();

    const addListener = vi.spyOn(document, 'addEventListener');
    const containerElement = document.createElement('div');

    mountDismissable({
      onDismiss,
      container: ref<HTMLElement | null>(containerElement),
    });

    const clickListener = addListener.mock.calls.find(([type]) => type === 'click')?.[1] as EventListener;

    clickListener({ target: null } as unknown as Event);
    expect(onDismiss).not.toHaveBeenCalled();
  });

  it('не подписывается на Escape при escape: false', () => {
    const onDismiss = vi.fn();
    const addListener = vi.spyOn(document, 'addEventListener');

    mountDismissable({ onDismiss, escape: false });

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(onDismiss).not.toHaveBeenCalled();
    expect(addListener).not.toHaveBeenCalled();
  });

  it('закрывает по Escape, если контейнер не передан', () => {
    const onDismiss = vi.fn();

    mountDismissable({ onDismiss });

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('снимает обработчики при размонтировании', () => {
    const containerElement = document.createElement('div');
    const onDismiss = vi.fn();

    mountDismissable({
      onDismiss,
      container: ref<HTMLElement | null>(containerElement),
    });
    unmountDismissable();

    clickOn(document.body);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(onDismiss).not.toHaveBeenCalled();
  });

  it('не подписывается и не отписывается на сервере', () => {
    envMocks.isClient.mockReturnValue(false);

    const addListener = vi.spyOn(document, 'addEventListener');
    const removeListener = vi.spyOn(document, 'removeEventListener');
    const containerElement = document.createElement('div');

    mountDismissable({
      onDismiss: vi.fn(),
      container: ref<HTMLElement | null>(containerElement),
    });
    unmountDismissable();

    expect(addListener).not.toHaveBeenCalled();
    expect(removeListener).not.toHaveBeenCalled();
  });
});
