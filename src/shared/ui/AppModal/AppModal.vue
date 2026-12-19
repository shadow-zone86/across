<template>
  <dialog
    ref="dialogRef"
    class="app-modal"
    :aria-label="label"
    @cancel.prevent="emit('close')"
    @click="onBackdropClick"
    @close="onNativeClose"
  >
    <div class="app-modal__shell">
      <button
        type="button"
        class="app-modal__close"
        aria-label="Закрыть окно"
        @click="emit('close')"
      >
        <AppIcon name="close" :width="20" :height="20" />
      </button>
      <div class="app-modal__panel">
        <slot />
      </div>
    </div>
  </dialog>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { isClient } from '@/shared/lib/dom/env';
import { AppIcon } from '@/shared/ui/AppIcon';

interface Props {
  open: boolean
  label: string
}

interface Emits {
  close: []
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const dialogRef = ref<HTMLDialogElement | null>(null);

function syncDialog(open: boolean): void {
  const dialog = dialogRef.value;

  if (!dialog || !isClient()) {
    return;
  }

  if (open && !dialog.open) {
    dialog.showModal();
  } else if (!open && dialog.open) {
    dialog.close();
  }
}

function onBackdropClick(event: MouseEvent): void {
  if (event.target === dialogRef.value) {
    emit('close');
  }
}

function onNativeClose(): void {
  if (props.open) {
    emit('close');
  }
}

watch(
  () => props.open,
  (open: boolean): void => {
    syncDialog(open);
  },
);

onMounted((): void => {
  syncDialog(props.open);
});

onBeforeUnmount((): void => {
  if (dialogRef.value?.open) {
    dialogRef.value.close();
  }
});
</script>

<style scoped lang="scss">
.app-modal {
  width: min(100% - 32px, 1040px);
  max-width: none;
  max-height: none;
  padding: 0;
  margin: auto;
  overflow: visible;
  color: $color-text;
  background: transparent;
  border: 0;

  &::backdrop {
    background: $color-overlay-strong;
    backdrop-filter: blur(10px);
  }
}

.app-modal__shell {
  position: relative;
}

.app-modal__panel {
  max-height: min(88vh, 900px);
  overflow: auto;
  background: $gradient-panel;
  border: 1px solid $color-border-strong;
  border-radius: $radius-xl;
  box-shadow: $shadow-card, $shadow-glow;
  overscroll-behavior: contain;

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-thumb {
    background: $color-white-16;
    border-radius: $radius-pill;
  }
}

.app-modal__close {
  @include flex-center(row, 0);
  @include touch-target(44px, 44px);
  @include transition((background-color, transform, border-color), $duration-base, $ease-standard);

  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 5;
  width: 44px;
  height: 44px;
  color: $color-text-primary;
  background: $color-glass-strong;
  border: 1px solid $color-border-strong;
  border-radius: $radius-round;
  backdrop-filter: blur(12px);

  &:focus-visible {
    @include focus-ring;
  }

  @include interactive-hover {
    background: $color-navy-bright;
    border-color: $color-border-accent;
    transform: scale(1.05);
  }
}

@include media-max-md {
  .app-modal {
    width: min(100% - 16px, 1040px);
  }

  .app-modal__panel {
    max-height: 90vh;
    border-radius: $radius-lg;
  }
}
</style>
