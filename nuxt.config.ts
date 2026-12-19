import pkg from './package.json';
import { withSharedScss } from './src/app/lib/scss/withSharedScss';
import {
  SITE_LANG,
  SITE_NAME,
  SITE_THEME_COLOR,
  SITE_TITLE,
  SITE_URL,
} from './src/shared/config/constants';

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  devServer: {
    host: '127.0.0.1',
  },

  srcDir: 'src',
  dir: {
    layouts: 'app/layouts',
    plugins: 'app/lib/plugins',
  },

  ssr: true,

  modules: ['@pinia/nuxt'],

  runtimeConfig: {
    public: {
      appVersion: pkg.version,
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || SITE_URL,
    },
  },

  css: ['@/app/styles/main.scss'],

  vite: {
    plugins: [
      {
        // Nuxt 4.7.1 ещё пишет устаревший `css.devSourcemap`, а Vite 8 ждёт
        // `dev.sourcemap.css`. Удаляем шим после перехода Nuxt на новый ключ.
        name: 'across:vite-css-sourcemap-compat',
        config(config) {
          const css = config.css;

          if (!css || css.devSourcemap === undefined) {
            return;
          }

          const devSourcemap = css.devSourcemap;

          config.dev ??= {};

          const sourcemap = config.dev.sourcemap;

          config.dev.sourcemap =
            typeof sourcemap === 'object'
              ? { ...sourcemap, css: sourcemap.css ?? devSourcemap }
              : sourcemap === true
                ? true
                : { css: devSourcemap };

          delete css.devSourcemap;
        },
      },
    ],
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: withSharedScss,
        },
      },
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: SITE_LANG, 'data-atom-theme': 'dark' },
      title: SITE_TITLE,
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: SITE_THEME_COLOR },
        { name: 'color-scheme', content: 'dark' },
        { name: 'application-name', content: SITE_NAME },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'preload', as: 'font', type: 'font/ttf', href: '/fonts/Rosatom-Regular.ttf', crossorigin: 'anonymous' },
        { rel: 'preload', as: 'font', type: 'font/ttf', href: '/fonts/Rosatom-Bold.ttf', crossorigin: 'anonymous' },
      ],
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/robots.txt', '/sitemap.xml'],
      failOnError: true,
    },
  },
});
