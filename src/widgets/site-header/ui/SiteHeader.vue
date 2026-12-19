<template>
  <header class="site-header" :class="{ 'site-header--scrolled': isScrolled }">
    <span
      class="site-header__progress"
      :style="{ transform: `scaleX(${progress})` }"
      aria-hidden="true"
    />

    <AppContainer class="site-header__container">
      <AppLogo @click="ui.closeMobileMenu()" />

      <nav class="site-header__nav" aria-label="Основная навигация">
        <a
          v-for="item in MAIN_NAV"
          :key="item.id"
          class="site-header__link"
          :class="{ 'site-header__link--active': activeSection === item.id }"
          :href="item.href"
          :aria-current="activeSection === item.id ? 'location' : undefined"
          @click="activeSection = item.id"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="site-header__actions">
        <span class="site-header__data">
          <span class="site-header__data-dot" aria-hidden="true" />
          {{ DATA_UPDATED_LABEL }}
        </span>
        <AppButton
          class="site-header__cta"
          href="#map"
          size="sm"
          icon="arrow-down"
          @click="ui.closeMobileMenu()"
        >
          {{ HEADER_CTA_LABEL }}
        </AppButton>
        <button
          type="button"
          class="site-header__burger"
          aria-label="Открыть меню"
          :aria-expanded="ui.isMobileMenuOpen"
          :aria-controls="MOBILE_MENU_ID"
          @click="ui.toggleMobileMenu()"
        >
          <AppIcon name="menu" :width="22" :height="22" />
        </button>
      </div>
    </AppContainer>

    <Teleport to="body">
      <Transition name="drawer">
        <div
          v-if="ui.isMobileMenuOpen"
          :id="MOBILE_MENU_ID"
          class="site-header__drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Меню сайта"
        >
          <div class="site-header__drawer-head">
            <AppLogo @click="ui.closeMobileMenu()" />
            <button
              type="button"
              class="site-header__drawer-close"
              aria-label="Закрыть меню"
              @click="ui.closeMobileMenu()"
            >
              <AppIcon name="close" :width="22" :height="22" />
            </button>
          </div>

          <nav class="site-header__drawer-nav" aria-label="Мобильная навигация">
            <a
              v-for="(item, index) in MAIN_NAV"
              :key="item.id"
              class="site-header__drawer-link"
              :href="item.href"
              @click="closeFromDrawer(item.id)"
            >
              <span class="site-header__drawer-index">0{{ index + 1 }}</span>
              <span class="site-header__drawer-label">{{ item.label }}</span>
              <AppIcon name="arrow-up-right" :width="22" :height="22" />
            </a>
          </nav>

          <div class="site-header__drawer-footer">
            <p class="site-header__drawer-note">
              <span class="site-header__data-dot" aria-hidden="true" />
              Данные обновлены {{ DATA_UPDATED_LABEL }}
            </p>
            <AppButton href="#map" block size="lg" icon="map" icon-position="left" @click="ui.closeMobileMenu()">
              Открыть карту строек
            </AppButton>
          </div>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useUiStore } from '@/app/stores/ui';
import { DATA_UPDATED_LABEL, MAIN_NAV, SECTION_IDS } from '@/shared/config/constants';
import { isClient } from '@/shared/lib/dom/env';
import { useDismissable } from '@/shared/lib/dom/useDismissable';
import { AppButton } from '@/shared/ui/AppButton';
import { AppContainer } from '@/shared/ui/AppContainer';
import { AppIcon } from '@/shared/ui/AppIcon';
import { AppLogo } from '@/shared/ui/AppLogo';
import { DESKTOP_MEDIA_QUERY, HEADER_CTA_LABEL, MOBILE_MENU_ID } from '../config/constants';
import { useActiveSection } from '../lib/composables/useActiveSection';
import { useScrollState } from '../lib/composables/useScrollState';

const ui = useUiStore();
const { isMobileMenuOpen } = storeToRefs(ui);
const { isScrolled, progress } = useScrollState();
const activeSection = useActiveSection(SECTION_IDS);

useDismissable({
  onDismiss: (): void => ui.closeMobileMenu(),
  escape: true,
});

let desktopMedia: MediaQueryList | null = null;

function onDesktopChange(event: MediaQueryListEvent): void {
  if (event.matches) {
    ui.closeMobileMenu();
  }
}

function closeFromDrawer(id: string): void {
  activeSection.value = id;
  ui.closeMobileMenu();
}

watch(isMobileMenuOpen, (open: boolean): void => {
  if (!isClient()) {
    return;
  }

  document.body.style.overflow = open ? 'hidden' : '';
});

onMounted((): void => {
  if (!isClient() || typeof window.matchMedia !== 'function') {
    return;
  }

  desktopMedia = window.matchMedia(DESKTOP_MEDIA_QUERY);
  desktopMedia.addEventListener('change', onDesktopChange);
});

onBeforeUnmount((): void => {
  desktopMedia?.removeEventListener('change', onDesktopChange);

  if (isClient()) {
    document.body.style.overflow = '';
  }
});
</script>

<style scoped lang="scss">
.site-header {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: $z-index-header;
  padding: 18px 0;
  border-bottom: 1px solid transparent;
  transition:
    padding $duration-base $ease-standard,
    background-color $duration-base $ease-standard,
    border-color $duration-base $ease-standard,
    backdrop-filter $duration-base $ease-standard;
}

.site-header--scrolled {
  padding: 10px 0;
  background: $color-glass;
  border-bottom-color: $color-border;
  backdrop-filter: blur(20px) saturate(1.3);
}

.site-header__progress {
  position: absolute;
  right: 0;
  bottom: -1px;
  left: 0;
  height: 2px;
  background: linear-gradient(90deg, $color-blue, $color-accent-strong, $color-mint);
  box-shadow: 0 0 12px $color-accent-24;
  transform-origin: 0 50%;
  will-change: transform;
}

.site-header__container {
  @include flex-between(center, $spacing-lg);
}

.site-header__nav {
  @include flex-row(center, center, 4px);
}

.site-header__link {
  position: relative;
  padding: 9px 14px;
  font-size: $font-size-sm;
  font-weight: $font-weight-medium;
  line-height: 1.2;
  color: $color-text-muted;
  border-radius: $radius-pill;
  transition:
    color $duration-base $ease-standard,
    background-color $duration-base $ease-standard;

  &::after {
    content: '';
    position: absolute;
    bottom: 2px;
    left: 50%;
    width: 18px;
    height: 2px;
    background: $gradient-primary;
    border-radius: $radius-pill;
    opacity: 0;
    transform: translateX(-50%) scaleX(0.4);
    transition:
      opacity $duration-base $ease-standard,
      transform $duration-base $ease-standard;
  }

  &:focus-visible {
    @include focus-ring;
  }

  @include hover-only {
    &:hover {
      color: $color-text-primary;
      background: $color-white-06;
    }
  }
}

.site-header__link--active {
  color: $color-text-primary;

  &::after {
    opacity: 1;
    transform: translateX(-50%) scaleX(1);
  }
}

.site-header__actions {
  @include flex-row(center, flex-end, $spacing-md);
}

.site-header__data {
  @include inline-flex(row, flex-start, center, nowrap, 8px);

  font-size: $font-size-xs;
  font-weight: $font-weight-medium;
  color: $color-text-muted;
  white-space: nowrap;
}

.site-header__data-dot {
  flex: none;
  width: 7px;
  height: 7px;
  background: $color-mint;
  border-radius: $radius-round;
  box-shadow: 0 0 12px $color-mint;
  animation: header-pulse 2.4s ease-in-out infinite;
}

.site-header__burger {
  @include flex-center(row, 0);
  @include touch-target(44px, 44px);

  display: none;
  color: $color-text-primary;
  background: $color-white-06;
  border: 1px solid $color-border;
  border-radius: $radius-round;

  &:focus-visible {
    @include focus-ring;
  }
}

// --- Мобильное меню ---

.site-header__drawer {
  @include flex-col(stretch, flex-start, $spacing-xl);

  position: fixed;
  inset: 0;
  z-index: $z-index-drawer + 1;
  padding: 18px 20px 28px;
  overflow-y: auto;
  background:
    radial-gradient(520px 360px at 90% 0%, $color-accent-24, transparent 65%),
    radial-gradient(460px 380px at 0% 100%, $color-navy-70, transparent 70%),
    $color-bg;
}

.site-header__drawer-head {
  @include flex-between(center, $spacing-md);
}

.site-header__drawer-close {
  @include flex-center(row, 0);
  @include touch-target(44px, 44px);

  color: $color-text-primary;
  background: $color-white-06;
  border: 1px solid $color-border-strong;
  border-radius: $radius-round;

  &:focus-visible {
    @include focus-ring;
  }
}

.site-header__drawer-nav {
  @include flex-col(stretch, flex-start, 6px);

  flex: 1;
  margin-top: $spacing-lg;
}

.site-header__drawer-link {
  @include flex-row(center, flex-start, 14px);

  padding: 16px 4px;
  font-size: 1.5rem;
  font-weight: $font-weight-bold;
  line-height: 1.1;
  color: $color-text-primary;
  border-bottom: 1px solid $color-border;

  svg {
    margin-left: auto;
    color: $color-accent-strong;
  }
}

.site-header__drawer-index {
  font-size: $font-size-xs;
  font-weight: $font-weight-bold;
  letter-spacing: 0.08em;
  color: $color-accent-strong;
}

.site-header__drawer-label {
  flex: 1;
}

.site-header__drawer-footer {
  @include flex-col(stretch, flex-start, $spacing-md);

  margin-top: auto;
}

.site-header__drawer-note {
  @include inline-flex(row, flex-start, center, nowrap, 8px);

  font-size: $font-size-xs;
  color: $color-text-muted;
}

.drawer-enter-active,
.drawer-leave-active {
  transition:
    opacity $duration-base $ease-standard,
    transform $duration-base $ease-standard;
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
  transform: translateX(28px);
}

@keyframes header-pulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }

  50% {
    opacity: 0.55;
    transform: scale(0.8);
  }
}

@include media-max-xl {
  .site-header__data {
    display: none;
  }
}

@include media-max-lg {
  .site-header__nav,
  .site-header__cta {
    display: none;
  }

  .site-header__burger {
    display: inline-flex;
  }
}

@include motion-reduce {
  .site-header__data-dot {
    animation: none;
  }

  .drawer-enter-active,
  .drawer-leave-active {
    transition: opacity $duration-base linear;
  }

  .drawer-enter-from,
  .drawer-leave-to {
    transform: none;
  }
}
</style>
