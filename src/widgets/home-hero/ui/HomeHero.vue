<template>
  <section id="overview" class="home-hero" aria-labelledby="hero-title">
    <div class="home-hero__backdrop" aria-hidden="true" />
    <video
      class="home-hero__video"
      autoplay
      muted
      loop
      playsinline
      preload="auto"
      poster="/media/posters/hero-poster.webp"
      aria-hidden="true"
      tabindex="-1"
    >
      <source src="/media/videos/hero-plant.mp4" type="video/mp4">
      <source src="/media/videos/hero-plant.webm" type="video/webm">
    </video>
    <span class="home-hero__overlay" aria-hidden="true" />
    <span class="home-hero__grid" aria-hidden="true" />
    <span class="home-hero__glow" aria-hidden="true" />

    <div class="home-hero__scene" aria-hidden="true">
      <AtomScene />
    </div>

    <AppContainer class="home-hero__container">
      <div class="home-hero__content">
        <div class="home-hero__copy">
          <p class="home-hero__badge">
            <span class="home-hero__badge-dot" aria-hidden="true" />
            {{ BRAND_EYEBROW }} · {{ DATA_UPDATED_LABEL }}
          </p>

          <h1 id="hero-title" class="home-hero__title">
            Энергия,<br>
            которую <span class="home-hero__accent">строят</span><br>
            прямо сейчас
          </h1>

          <p class="home-hero__lead">
            {{ stats.projectCount }} проектов, {{ stats.blockCount }} энергоблоков и
            {{ formatPowerGw(stats.capacityMw) }} мощности. Смотрите, как меняется карта
            атомной энергетики — от первой сваи до промышленного пуска.
          </p>

          <div class="home-hero__actions">
            <AppButton href="#map" size="lg" icon="arrow-down">
              Открыть карту строек
            </AppButton>
            <AppButton href="#media" variant="secondary" size="lg" icon="play" icon-position="left">
              Смотреть сюжет
            </AppButton>
          </div>

          <ul class="home-hero__facts" aria-label="Ключевые факты">
            <li v-for="fact in facts" :key="fact" class="home-hero__fact">
              <AppIcon name="check" :width="15" :height="15" />
              {{ fact }}
            </li>
          </ul>
        </div>

        <aside v-if="featured" class="home-hero__featured" aria-label="Проект в фокусе">
          <div class="home-hero__featured-head">
            <span class="home-hero__featured-label">
              <AppIcon name="sparkles" :width="15" :height="15" />
              Проект в фокусе
            </span>
            <ProjectStatusBadge :status="featured.status" size="sm" />
          </div>

          <div class="home-hero__featured-body">
            <img
              class="home-hero__featured-image"
              :src="featured.image"
              :alt="featured.imageAlt"
              width="88"
              height="88"
              loading="eager"
              decoding="async"
              fetchpriority="high"
            >
            <div class="home-hero__featured-text">
              <p class="home-hero__featured-meta">{{ featured.country }} · {{ featured.city }}</p>
              <p class="home-hero__featured-name">{{ featured.name }}</p>
              <p class="home-hero__featured-power">{{ formatPowerMw(featured.capacityMw) }}</p>
            </div>
            <button
              type="button"
              class="home-hero__featured-button"
              aria-label="Показать АЭС «Аккую» на карте строек"
              @click="openFeaturedOnMap"
            >
              <AppIcon name="arrow-up-right" :width="20" :height="20" />
            </button>
          </div>

          <ProjectProgress
            :value="featured.progress"
            :color="statusMeta.color"
            :aria-label="`Готовность проекта ${featured.name}`"
            size="sm"
          />
        </aside>
      </div>

      <HeroKpis class="home-hero__kpis" />
    </AppContainer>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import {
  getPortfolioStats,
  getProjectById,
  PROJECTS,
  PROJECT_STATUS_META,
  ProjectProgress,
  ProjectStatusBadge,
  useProjectStore,
} from '@/entities/project';
import type { Project, ProjectStatusMeta } from '@/entities/project';
import { formatPowerGw, formatPowerMw } from '@/shared/lib/format/formatNumber';
import { scrollToSection } from '@/shared/lib/dom/scrollToSection';
import { BRAND_EYEBROW, DATA_UPDATED_LABEL } from '@/shared/config/site';
import { AppButton } from '@/shared/ui/AppButton';
import { AppContainer } from '@/shared/ui/AppContainer';
import { AppIcon } from '@/shared/ui/AppIcon';
import AtomScene from './components/AtomScene.vue';
import HeroKpis from './components/HeroKpis.vue';

const FEATURED_ID = 'akkuyu';
const stats = getPortfolioStats();
const projectStore = useProjectStore();

const featured = computed<Project>(() => getProjectById(FEATURED_ID) ?? PROJECTS[0]!);
const statusMeta = computed<ProjectStatusMeta>(() => PROJECT_STATUS_META[featured.value.status]);

const facts: readonly string[] = [
  `${stats.countryCount} стран`,
  `${stats.preparationCount + stats.constructionCount} площадок в работе`,
  'Данные обновлены сегодня',
];

function openFeaturedOnMap(): void {
  projectStore.selectProject(FEATURED_ID);
  scrollToSection('map');
}
</script>

<style scoped lang="scss">
.home-hero {
  position: relative;
  display: flex;
  min-height: 100svh;
  padding-top: 112px;
  overflow: hidden;
  isolation: isolate;
  background: $color-bg-deep url('/media/posters/hero-poster.webp') center / cover no-repeat;
}

.home-hero__backdrop {
  @include overlay(0);

  background: $color-bg-deep;
  opacity: 0.25;
}

.home-hero__video {
  @include overlay(0);

  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 44%;
  filter: saturate(0.88) brightness(0.64) contrast(1.08) hue-rotate(-8deg);
}

.home-hero__overlay {
  @include overlay(1);

  background: $gradient-hero-overlay;
}

.home-hero__grid {
  @include overlay(1);

  background-image:
    linear-gradient($color-white-04 1px, transparent 1px),
    linear-gradient(90deg, $color-white-04 1px, transparent 1px);
  background-size: 76px 76px;
  mask-image: linear-gradient(to bottom, $color-bg-deep 0%, transparent 70%);
  opacity: 0.7;
}

.home-hero__glow {
  @include overlay(1);

  background:
    radial-gradient(620px 520px at 78% 42%, $color-accent-24, transparent 68%),
    radial-gradient(520px 380px at 8% 92%, $color-navy-50, transparent 70%);
  pointer-events: none;
}

.home-hero__scene {
  position: absolute;
  top: 47%;
  right: -4%;
  z-index: 2;
  width: min(54vw, 760px);
  opacity: 0.95;
  transform: translateY(-50%);
  pointer-events: none;
}

.home-hero__container {
  position: relative;
  z-index: 3;
  display: flex;
  flex: 1;
  flex-direction: column;
  width: 100%;
}

.home-hero__content {
  display: grid;
  flex: 1;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: $spacing-xl;
  align-items: center;
  padding: clamp(28px, 5vh, 56px) 0 clamp(32px, 4.5vh, 52px);
}

.home-hero__copy {
  min-width: 0;
}

.home-hero__badge {
  @include inline-flex(row, flex-start, center, nowrap, 10px);

  padding: 9px 14px;
  margin-bottom: clamp(20px, 3vh, 30px);
  font-size: $font-size-xs;
  font-weight: $font-weight-bold;
  line-height: 1.2;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: $color-accent-soft;
  background: $color-accent-08;
  border: 1px solid $color-border-accent;
  border-radius: $radius-pill;
  backdrop-filter: blur(10px);
}

.home-hero__badge-dot {
  flex: none;
  width: 7px;
  height: 7px;
  background: $color-mint;
  border-radius: $radius-round;
  box-shadow: 0 0 12px $color-mint;
}

.home-hero__title {
  font-size: $font-size-fluid-display;
  font-weight: $font-weight-bold;
  line-height: 0.98;
  letter-spacing: -0.015em;
  color: $color-text-primary;
  text-wrap: balance;
}

.home-hero__accent {
  @include gradient-text;
}

.home-hero__lead {
  max-width: 640px;
  margin-top: clamp(20px, 3vh, 28px);
  font-size: $font-size-fluid-lead;
  line-height: 1.58;
  color: $color-text;
}

.home-hero__actions {
  @include flex-row(center, flex-start, $spacing-sm);

  flex-wrap: wrap;
  margin-top: clamp(24px, 3.4vh, 36px);
}

.home-hero__facts {
  @include flex-row(center, flex-start, $spacing-lg);

  flex-wrap: wrap;
  margin-top: clamp(20px, 3vh, 30px);
}

.home-hero__fact {
  @include inline-flex(row, flex-start, center, nowrap, 7px);

  font-size: $font-size-xs;
  font-weight: $font-weight-medium;
  color: $color-text-muted;

  svg {
    color: $color-mint;
  }
}

// --- Карточка проекта в фокусе ---

.home-hero__featured {
  @include glass-panel($radius-xl);
  @include flex-col(stretch, flex-start, $spacing-md);

  place-self: end end;
  width: min(100%, 360px);
  padding: 18px 20px 20px;
  margin-bottom: clamp(0px, 3vh, 32px);
  background: $color-glass;
  animation: featured-in 0.9s $ease-standard 0.35s both;
}

.home-hero__featured-head {
  @include flex-between(center, $spacing-sm);
}

.home-hero__featured-label {
  @include inline-flex(row, flex-start, center, nowrap, 7px);

  font-size: $font-size-2xs;
  font-weight: $font-weight-bold;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: $color-text-muted;

  svg {
    color: $color-accent-strong;
  }
}

.home-hero__featured-body {
  @include flex-row(center, flex-start, 14px);
}

.home-hero__featured-image {
  flex: none;
  width: 78px;
  height: 78px;
  object-fit: cover;
  border: 1px solid $color-border-strong;
  border-radius: $radius-md;
}

.home-hero__featured-text {
  flex: 1;
  min-width: 0;
}

.home-hero__featured-meta {
  margin-bottom: 4px;
  overflow: hidden;
  font-size: $font-size-2xs;
  letter-spacing: 0.06em;
  text-overflow: ellipsis;
  text-transform: uppercase;
  white-space: nowrap;
  color: $color-text-muted;
}

.home-hero__featured-name {
  font-size: $font-size-lg;
  font-weight: $font-weight-bold;
  line-height: 1.2;
  color: $color-text-primary;
}

.home-hero__featured-power {
  margin-top: 3px;
  font-size: $font-size-xs;
  color: $color-accent-soft;
}

.home-hero__featured-button {
  @include flex-center(row, 0);
  @include touch-target(44px, 44px);
  @include transition((background-color, color, transform, border-color), $duration-base, $ease-standard);

  flex: none;
  color: $color-white;
  background: $gradient-primary;
  border-radius: $radius-round;
  box-shadow: 0 8px 22px $color-blue-24;

  &:focus-visible {
    @include focus-ring;
  }

  @include interactive-hover {
    transform: rotate(45deg) scale(1.05);
    box-shadow: 0 10px 28px $color-accent-32;
  }
}

.home-hero__kpis {
  margin-top: auto;
}

@keyframes featured-in {
  from {
    opacity: 0;
    transform: translateY(18px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@include media-max-xl {
  .home-hero__scene {
    right: -14%;
    width: min(58vw, 660px);
    opacity: 0.7;
  }
}

@include media-max-lg {
  .home-hero {
    min-height: auto;
    padding-top: 104px;
  }

  .home-hero__content {
    grid-template-columns: 1fr;
    padding-top: 36px;
  }

  .home-hero__scene {
    top: 120px;
    right: -30%;
    width: 92vw;
    max-width: 640px;
    opacity: 0.42;
    transform: none;
  }

  .home-hero__featured {
    justify-self: start;
    margin-bottom: 0;
  }
}

@include media-max-md {
  .home-hero__video {
    object-position: 62% center;
  }

  .home-hero__title {
    br:nth-of-type(2) {
      display: none;
    }
  }

  .home-hero__lead {
    max-width: none;
  }
}

@include media-max-sm {
  .home-hero {
    padding-top: 92px;
  }

  .home-hero__actions {
    align-items: stretch;

    :deep(.app-button) {
      flex: 1 1 100%;
    }
  }

  .home-hero__facts {
    display: none;
  }

  .home-hero__featured {
    width: 100%;
  }
}

@include motion-reduce {
  .home-hero__video {
    display: none;
  }

  .home-hero__featured {
    animation: none;
  }
}
</style>
