<template>
  <component
    :is="tag"
    class="app-link"
    :class="[`app-link--${variant}`, { 'app-link--external': external }]"
    :href="href"
    :to="isInternalRoute ? href : undefined"
    :target="isHttp ? '_blank' : undefined"
    :rel="isHttp ? 'noopener noreferrer' : undefined"
  >
    <span class="app-link__label"><slot /></span>
    <AppIcon
      v-if="showExternalIcon"
      class="app-link__icon"
      name="external"
      :width="14"
      :height="14"
    />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { AppIcon } from '@/shared/ui/AppIcon';
import { isHttpHref } from '@/shared/lib/url/externalLink';

interface Props {
  href: string
  external?: boolean
  variant?: 'default' | 'muted' | 'accent'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  external: false,
});

const isHttp = computed<boolean>(() => isHttpHref(props.href));
const isInternalRoute = computed<boolean>(() => props.href.startsWith('/'));
const tag = computed<string>(() => (isInternalRoute.value ? 'nuxt-link' : 'a'));
const showExternalIcon = computed<boolean>(() => props.external || isHttp.value);
</script>

<style scoped lang="scss">
.app-link {
  @include inline-flex(row, flex-start, center, nowrap, 6px);
  @include transition(color, $duration-base, $ease-standard);

  color: $color-text;
  text-decoration: none;

  &:focus-visible {
    @include focus-ring;
  }

  @include hover-only {
    &:hover {
      color: $color-accent-strong;
    }
  }
}

.app-link--muted {
  color: $color-text-muted;
}

.app-link--accent {
  font-weight: $font-weight-bold;
  color: $color-accent-strong;
}

.app-link__icon {
  opacity: 0.7;
}
</style>
