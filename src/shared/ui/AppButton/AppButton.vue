<template>
  <component
    :is="tag"
    class="app-button"
    :class="buttonClasses"
    :type="tag === 'button' ? type : undefined"
    :href="tag === 'a' ? href : undefined"
    :to="tag === 'nuxt-link' ? to : undefined"
    :target="isExternal ? '_blank' : undefined"
    :rel="isExternal ? 'noopener noreferrer' : undefined"
    :disabled="tag === 'button' ? disabled : undefined"
    :aria-label="ariaLabel"
  >
    <AppIcon
      v-if="icon && iconPosition === 'left'"
      :name="icon"
      :width="18"
      :height="18"
    />
    <span class="app-button__label"><slot /></span>
    <AppIcon
      v-if="icon && iconPosition === 'right'"
      :name="icon"
      :width="18"
      :height="18"
    />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { AppIcon } from '@/shared/ui/AppIcon';
import { isHttpHref } from '@/shared/lib/url/externalLink';
import type { IconName } from '@/shared/model/types';

interface Props {
  to?: string
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  icon?: IconName
  iconPosition?: 'left' | 'right'
  block?: boolean
  type?: 'button' | 'submit'
  ariaLabel?: string
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  to: '',
  href: '',
  variant: 'primary',
  size: 'md',
  icon: undefined,
  iconPosition: 'right',
  block: false,
  type: 'button',
  ariaLabel: '',
  disabled: false,
});

const isExternal = computed<boolean>(() => Boolean(props.href && isHttpHref(props.href)));

const tag = computed<string>(() => {
  if (props.to) {
    return 'nuxt-link';
  }

  if (props.href) {
    return 'a';
  }

  return 'button';
});

const buttonClasses = computed<string[]>(() => [
  `app-button--${props.variant}`,
  `app-button--${props.size}`,
  ...(props.block ? ['app-button--block'] : []),
]);
</script>

<style scoped lang="scss">
.app-button {
  @include inline-flex(row, center, center, nowrap, $spacing-xs);
  @include transition((transform, box-shadow, background-color, border-color, color), $duration-base, $ease-standard);

  position: relative;
  padding: 0 22px;
  min-height: 46px;
  font-size: $font-size-sm;
  font-weight: $font-weight-bold;
  line-height: 1.1;
  letter-spacing: 0.01em;
  white-space: nowrap;
  border: 1px solid transparent;
  border-radius: $radius-pill;
  cursor: pointer;

  &:focus-visible {
    @include focus-ring;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  @include interactive-hover {
    transform: translateY(-2px);
  }
}

.app-button--primary {
  color: $color-white;
  background: $gradient-primary;
  box-shadow: 0 10px 28px $color-blue-24, inset 0 1px 0 $color-white-24;

  @include interactive-hover {
    box-shadow: 0 16px 38px $color-accent-32, 0 0 26px $color-accent-24;
  }
}

.app-button--secondary {
  color: $color-text-primary;
  background: $color-white-06;
  border-color: $color-border-strong;
  backdrop-filter: blur(12px);

  @include interactive-hover {
    background: $color-white-10;
    border-color: $color-border-accent;
  }
}

.app-button--ghost {
  padding-right: 8px;
  padding-left: 8px;
  color: $color-accent-strong;

  @include interactive-hover {
    color: $color-accent-soft;
    background: $color-accent-08;
  }
}

.app-button--sm {
  min-height: 38px;
  padding-right: 16px;
  padding-left: 16px;
  font-size: $font-size-xs;
}

.app-button--lg {
  min-height: 56px;
  padding-right: 28px;
  padding-left: 28px;
  font-size: $font-size-md;
}

.app-button--block {
  width: 100%;
}

.app-button__label {
  display: inline-block;
}
</style>
