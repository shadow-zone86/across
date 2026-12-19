<template>
  <div class="app-container">
    <slot />
  </div>
</template>

<style scoped lang="scss">
.app-container {
  width: 100%;
  max-width: $container-max-width + $container-padding * 2;
  padding-right: $container-padding;
  padding-left: $container-padding;
  margin-right: auto;
  margin-left: auto;

  @include media-max-md {
    padding-right: $container-padding-mobile;
    padding-left: $container-padding-mobile;
  }
}
</style>
