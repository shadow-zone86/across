<template>
  <section id="analytics" class="portfolio-analytics" aria-labelledby="analytics-title">
    <AppContainer>
      <AppSectionHeader
        v-reveal
        index="02"
        eyebrow="Аналитика портфеля"
        description="Мощность, география и готовность площадок — в одном взгляде. Цифры помогают увидеть масштаб и синхронизировать приоритеты."
      >
        <template #title>
          <span id="analytics-title">Масштаб, который <span class="portfolio-analytics__accent">видно</span>.</span>
        </template>
      </AppSectionHeader>

      <div class="portfolio-analytics__grid">
        <StatusDonut v-reveal class="portfolio-analytics__donut" />
        <CountryBars v-reveal class="portfolio-analytics__countries" />
        <ReadinessGauge v-reveal class="portfolio-analytics__gauge" />
        <MilestoneList v-reveal class="portfolio-analytics__milestones" />
      </div>
    </AppContainer>
  </section>
</template>

<script setup lang="ts">
import { AppContainer } from '@/shared/ui/AppContainer';
import { AppSectionHeader } from '@/shared/ui/AppSectionHeader';
import CountryBars from './components/CountryBars.vue';
import MilestoneList from './components/MilestoneList.vue';
import ReadinessGauge from './components/ReadinessGauge.vue';
import StatusDonut from './components/StatusDonut.vue';
</script>

<style scoped lang="scss">
.portfolio-analytics {
  position: relative;
  padding: clamp(56px, 7vw, 96px) 0;
}

.portfolio-analytics__accent {
  @include gradient-text;
}

.portfolio-analytics__grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: $spacing-lg;
}

.portfolio-analytics__donut {
  grid-column: span 5;
}

.portfolio-analytics__countries {
  grid-column: span 7;
}

.portfolio-analytics__gauge {
  grid-column: span 4;
}

.portfolio-analytics__milestones {
  grid-column: span 8;
}

@include media-max-lg {
  .portfolio-analytics__donut,
  .portfolio-analytics__countries {
    grid-column: span 6;
  }

  .portfolio-analytics__gauge {
    grid-column: span 5;
  }

  .portfolio-analytics__milestones {
    grid-column: span 7;
  }
}

@include media-max-md {
  .portfolio-analytics__grid {
    grid-template-columns: 1fr;
  }

  .portfolio-analytics__donut,
  .portfolio-analytics__countries,
  .portfolio-analytics__gauge,
  .portfolio-analytics__milestones {
    grid-column: auto;
  }
}
</style>
