<template>
  <div class="error-page">
    <AppIconSprite />
    <div class="error-page__panel">
      <AppLogo static-logo />
      <p class="error-page__code">404</p>
      <h1 class="error-page__title">Маршрут не найден</h1>
      <p class="error-page__text">
        Похоже, этот энергоблок ещё не подключён к сети. Вернитесь на главную инфопанели.
      </p>
      <AppButton icon="arrow-left" icon-position="left" size="lg" @click="goHome">
        На главную
      </AppButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app';
import { AppButton } from '@/shared/ui/AppButton';
import { AppIconSprite } from '@/shared/ui/AppIconSprite';
import { AppLogo } from '@/shared/ui/AppLogo';

interface Props {
  error: NuxtError
}

defineProps<Props>();

useSeoMeta({
  title: 'Страница не найдена — Атомстрой',
  robots: 'noindex, nofollow',
});

function goHome(): void {
  clearError({ redirect: '/' });
}
</script>

<style scoped lang="scss">
.error-page {
  @include flex-center(row, 0);

  min-height: 100vh;
  padding: $spacing-lg;
  background:
    radial-gradient(700px 420px at 50% 10%, $color-accent-16, transparent 65%),
    $color-bg;
}

.error-page__panel {
  @include glass-panel($radius-2xl);
  @include flex-col(flex-start, flex-start, $spacing-lg);

  width: min(100%, 640px);
  padding: clamp(32px, 6vw, 64px);
  text-align: left;
}

.error-page__code {
  @include gradient-text;

  font-size: clamp(4rem, 12vw, 8rem);
  font-weight: $font-weight-bold;
  line-height: 0.9;
}

.error-page__title {
  font-size: $font-size-fluid-heading;
  font-weight: $font-weight-bold;
  color: $color-text-primary;
}

.error-page__text {
  color: $color-text-muted;
}
</style>
