import { onBeforeUnmount, onMounted, type Ref } from 'vue';
import { isClient } from './env';

interface DismissableOptions {
  onDismiss: () => void
  container?: Ref<HTMLElement | null>
  escape?: boolean
}

export function useDismissable({
  onDismiss,
  container,
  escape = true,
}: DismissableOptions): void {
  function onDocumentClick(event: MouseEvent): void {
    const root = container?.value;
    const target = event.target as Node | null;

    if (!root || !target || root.contains(target)) {
      return;
    }

    onDismiss();
  }

  function onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Escape') {
      return;
    }

    onDismiss();
  }

  onMounted((): void => {
    if (!isClient()) {
      return;
    }

    if (container) {
      document.addEventListener('click', onDocumentClick);
    }

    if (escape) {
      document.addEventListener('keydown', onKeydown);
    }
  });

  onBeforeUnmount((): void => {
    if (!isClient()) {
      return;
    }

    if (container) {
      document.removeEventListener('click', onDocumentClick);
    }

    if (escape) {
      document.removeEventListener('keydown', onKeydown);
    }
  });
}
