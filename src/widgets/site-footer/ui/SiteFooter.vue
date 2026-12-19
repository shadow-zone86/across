<template>
  <footer class="site-footer">
    <AppContainer>
      <div v-reveal class="site-footer__cta">
        <div class="site-footer__cta-copy">
          <p class="site-footer__eyebrow">Атомстрой · инфопанель строительства</p>
          <p class="site-footer__cta-title">
            Энергия будущего <span class="site-footer__cta-accent">начинается со стройки.</span>
          </p>
        </div>
        <AppButton href="#overview" variant="secondary" size="lg" icon="arrow-up">
          Наверх к обзору
        </AppButton>
      </div>

      <div class="site-footer__grid">
        <div class="site-footer__brand">
          <AppLogo static-logo />
          <p class="site-footer__text">
            Демонстрационная инфопанель строительного комплекса: орбитальная карта,
            метро-схема, аналитика портфеля и паспорта проектов.
          </p>
          <p class="site-footer__status">
            <span class="site-footer__status-dot" aria-hidden="true" />
            Данные обновлены {{ DATA_UPDATED_LABEL }}
          </p>
        </div>

        <nav class="site-footer__col" aria-label="Разделы сайта">
          <p class="site-footer__col-title">Разделы</p>
          <ul class="site-footer__list">
            <li v-for="item in MAIN_NAV" :key="item.id">
              <a class="site-footer__link" :href="item.href">{{ item.label }}</a>
            </li>
          </ul>
        </nav>

        <div class="site-footer__col">
          <p class="site-footer__col-title">Источники и медиа</p>
          <ul class="site-footer__list">
            <li>
              <AppLink :href="EXTERNAL_LINKS.rosatom" external variant="muted">Росатом</AppLink>
            </li>
            <li>
              <AppLink :href="EXTERNAL_LINKS.wikimedia" external variant="muted">Wikimedia Commons</AppLink>
            </li>
            <li>
              <AppLink :href="EXTERNAL_LINKS.mixkit" external variant="muted">Mixkit Free Video</AppLink>
            </li>
          </ul>
        </div>

        <div class="site-footer__col">
          <p class="site-footer__col-title">О прототипе</p>
          <ul class="site-footer__list">
            <li class="site-footer__meta">Nuxt 4 · статическая генерация</li>
            <li class="site-footer__meta">Шрифт Rosatom · локально</li>
            <li class="site-footer__meta">Версия {{ appVersion }}</li>
          </ul>
        </div>
      </div>

      <p class="site-footer__disclaimer">{{ DATA_DISCLAIMER }}</p>

      <div class="site-footer__bottom">
        <p>© 2026 Атомстрой. Демо-прототип.</p>
        <p>Интерфейсный концепт · только фронтенд</p>
      </div>
    </AppContainer>
  </footer>
</template>

<script setup lang="ts">
import {
  DATA_DISCLAIMER,
  DATA_UPDATED_LABEL,
  EXTERNAL_LINKS,
  MAIN_NAV,
} from '@/shared/config/constants';
import { AppButton } from '@/shared/ui/AppButton';
import { AppContainer } from '@/shared/ui/AppContainer';
import { AppLink } from '@/shared/ui/AppLink';
import { AppLogo } from '@/shared/ui/AppLogo';

const { appVersion } = useRuntimeConfig().public;
</script>

<style scoped lang="scss">
.site-footer {
  position: relative;
  padding: clamp(48px, 6vw, 80px) 0 28px;
  overflow: hidden;
  background:
    radial-gradient(760px 420px at 88% 0%, $color-navy-50, transparent 68%),
    linear-gradient(180deg, transparent 0%, $color-bg-deep 34%);
  border-top: 1px solid $color-border;
}

.site-footer__cta {
  @include flex-between(center, $spacing-xl);

  flex-wrap: wrap;
  padding-bottom: clamp(32px, 4vw, 48px);
  margin-bottom: clamp(32px, 4vw, 48px);
  border-bottom: 1px solid $color-border;
}

.site-footer__cta-copy {
  max-width: 860px;
}

.site-footer__eyebrow {
  margin-bottom: 14px;
  font-size: $font-size-xs;
  font-weight: $font-weight-bold;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: $color-accent-strong;
}

.site-footer__cta-title {
  font-size: clamp(2rem, 4.2vw, 3.6rem);
  font-weight: $font-weight-bold;
  line-height: 1.04;
  color: $color-text-primary;
  text-wrap: balance;
}

.site-footer__cta-accent {
  @include gradient-text;
}

.site-footer__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) repeat(3, minmax(0, 0.8fr));
  gap: $spacing-xl;
}

.site-footer__brand {
  max-width: 420px;
}

.site-footer__text {
  margin-top: 18px;
  font-size: $font-size-sm;
  line-height: 1.6;
  color: $color-text-muted;
}

.site-footer__status {
  @include inline-flex(row, flex-start, center, nowrap, 8px);

  margin-top: 18px;
  font-size: $font-size-xs;
  color: $color-text-muted;
}

.site-footer__status-dot {
  flex: none;
  width: 7px;
  height: 7px;
  background: $color-mint;
  border-radius: $radius-round;
  box-shadow: 0 0 10px $color-mint;
}

.site-footer__col-title {
  margin-bottom: 16px;
  font-size: $font-size-xs;
  font-weight: $font-weight-bold;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: $color-text-primary;
}

.site-footer__list {
  @include flex-col(flex-start, flex-start, 10px);
}

.site-footer__link {
  font-size: $font-size-sm;
  color: $color-text-muted;
  transition: color $duration-base $ease-standard;

  &:focus-visible {
    @include focus-ring;
  }

  @include hover-only {
    &:hover {
      color: $color-accent-strong;
    }
  }
}

.site-footer__meta {
  font-size: $font-size-sm;
  line-height: 1.45;
  color: $color-text-muted;
}

.site-footer__disclaimer {
  padding-top: 24px;
  margin-top: clamp(32px, 4vw, 48px);
  font-size: $font-size-xs;
  line-height: 1.55;
  color: $color-text-soft;
  border-top: 1px solid $color-border;
}

.site-footer__bottom {
  @include flex-between(center, $spacing-md);

  flex-wrap: wrap;
  padding-top: 18px;
  font-size: $font-size-xs;
  color: $color-text-soft;
}

@include media-max-lg {
  .site-footer__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .site-footer__brand {
    grid-column: 1 / -1;
    max-width: 560px;
  }
}

@include media-max-sm {
  .site-footer__grid {
    grid-template-columns: 1fr;
  }

  .site-footer__cta {
    :deep(.app-button) {
      width: 100%;
    }
  }
}
</style>
