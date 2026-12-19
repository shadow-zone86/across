import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

export const useUiStore = defineStore('ui', () => {
  const isMobileMenuOpen = ref<boolean>(false);
  const isAnyOverlayOpen = computed<boolean>(() => isMobileMenuOpen.value);

  function openMobileMenu(): void {
    isMobileMenuOpen.value = true;
  }

  function closeMobileMenu(): void {
    isMobileMenuOpen.value = false;
  }

  function toggleMobileMenu(): void {
    isMobileMenuOpen.value = !isMobileMenuOpen.value;
  }

  return {
    isMobileMenuOpen,
    isAnyOverlayOpen,
    openMobileMenu,
    closeMobileMenu,
    toggleMobileMenu,
  };
});
