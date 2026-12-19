import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it } from 'vitest';
import { useUiStore } from './ui';

describe('useUiStore', () => {
  beforeEach(() => setActivePinia(createPinia()));

  it('открывает и закрывает мобильное меню', () => {
    const ui = useUiStore();

    ui.openMobileMenu();
    expect(ui.isMobileMenuOpen).toBe(true);

    ui.closeMobileMenu();
    expect(ui.isMobileMenuOpen).toBe(false);
  });

  it('переключает состояние мобильного меню', () => {
    const ui = useUiStore();

    ui.toggleMobileMenu();
    expect(ui.isAnyOverlayOpen).toBe(true);

    ui.toggleMobileMenu();
    expect(ui.isAnyOverlayOpen).toBe(false);
  });
});
