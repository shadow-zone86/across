<template>
  <div class="app-layout">
    <a class="skip-link" href="#main">Перейти к содержанию</a>
    <AppIconSprite />
    <SiteHeader />
    <main id="main" class="app-layout__main">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
import { AppIconSprite } from '@/shared/ui/AppIconSprite';
import { SiteFooter } from '@/widgets/site-footer';
import { SiteHeader } from '@/widgets/site-header';
</script>

<style scoped lang="scss">
.app-layout {
  @include flex-col(stretch, flex-start, 0);

  position: relative;
  min-height: 100vh;
  overflow-x: clip;
}

.app-layout__main {
  position: relative;
  flex: 1;
}
</style>
