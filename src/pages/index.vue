<template>
  <div class="home-page">
    <HomeHero />
    <PortfolioMap />
    <PortfolioAnalytics />
    <PortfolioGrid />
    <MediaStories />
  </div>
</template>

<script setup lang="ts">
import { usePageSeo } from '@/app/lib/composables/usePageSeo';
import { PAGE_CONTENT } from '@/shared/config/seo';
import { HomeHero } from '@/widgets/home-hero';
import { MediaStories } from '@/widgets/media-stories';
import { PortfolioAnalytics } from '@/widgets/portfolio-analytics';
import { PortfolioGrid } from '@/widgets/portfolio-grid';
import { PortfolioMap } from '@/widgets/portfolio-map';

usePageSeo(PAGE_CONTENT.home.title, PAGE_CONTENT.home.description);
</script>
