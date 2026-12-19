<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
import {
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_OG_LOCALE,
} from '@/shared/config/constants';
import { absoluteUrl } from '@/shared/lib/url/absoluteUrl';

const route = useRoute();
const { siteUrl } = useRuntimeConfig().public;

const canonical = computed<string>(() => absoluteUrl(siteUrl, route.path));
const ogImage = computed<string>(() => absoluteUrl(siteUrl, SITE_OG_IMAGE));

useHead({
  link: computed(() => [{ rel: 'canonical', href: canonical.value }]),
});

useSeoMeta({
  ogUrl: canonical,
  ogSiteName: SITE_NAME,
  ogLocale: SITE_OG_LOCALE,
  ogImage,
  ogImageAlt: 'Атомстрой — инфопанель строительства Росатома',
});
</script>
