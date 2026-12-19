---
name: atom-seo
description: >-
  SEO статического сайта «Атомстрой»: title и description, canonical и Open
  Graph, один h1, alt, ЧПУ, robots.txt и sitemap.xml, пререндер маршрутов.
  Применять при добавлении страницы, маршрута, изменении метатегов, проверке
  выдачи и статической сборки.
---

# Атомстрой: SEO

Канонические правила — `README.md`, раздел «SEO». Сайт статический (SSG):
всё SEO должно быть в собранном HTML. Маршруты, которые не пререндерены, на
статике не существуют.

## Где что лежит

| Что | Где |
|-----|-----|
| title, description, Open Graph, Twitter | `usePageSeo` в `src/app/lib/composables/usePageSeo.ts` |
| Заголовок и описание главной | `PAGE_CONTENT.home` в `src/shared/config/seo.ts` |
| Название, описание, URL, OG-картинка | `src/shared/config/site.ts` |
| canonical, `og:url`, `og:site_name`, `og:locale`, `og:image` | `src/app.vue` |
| Базовый адрес | `runtimeConfig.public.siteUrl`, переопределяется `NUXT_PUBLIC_SITE_URL` |
| Маршруты | `APP_PATHS` в `src/shared/config/navigation.ts` |
| `robots.txt` | `server/routes/robots.txt.ts` |
| `sitemap.xml` | `server/routes/sitemap.xml.ts` |
| Список пререндера | `nitro.prerender.routes` в `nuxt.config.ts` |
| Страница ошибки | `src/error.vue` (`noindex, nofollow`) |
| OG-обложка | `public/images/og-cover.jpg` (1200×630) |

## Новая страница

1. Создайте `src/pages/<route>.vue`; вызовите `usePageSeo(title, description)`.
   Заголовок и описание — из `PAGE_CONTENT` (`src/shared/config/seo.ts`).
2. Выведите ровно один `<h1>` на страницу (на главной это заголовок hero,
   `id="hero-title"`). Остальные заголовки — `<h2>`/`<h3>`.
3. Добавьте маршрут в `APP_PATHS` и интерфейс `AppPaths`
   (`src/shared/model/interfaces.ts`).
4. Обновите `server/routes/sitemap.xml.ts` (`STATIC_PAGES`): путь, `lastmod`
   из `DATA_UPDATED_ISO`, `changefreq`, `priority`.
5. Добавьте маршрут в `nitro.prerender.routes`, если он не находится
   `crawlLinks` по ссылкам.
6. У всех `<img>` заполните `alt`; декоративные изображения и видео — с
   `aria-hidden="true"` / `alt=""`.

## Мета и медиа

- `usePageSeo` формирует `title` как «{title} — {SITE_NAME}», а также
  `description`, `ogTitle`, `ogDescription`, `twitter:card`,
  `twitter:title`, `twitter:description`.
- `src/app.vue` собирает canonical по `route.path` (query отбрасывается) и
  абсолютный `og:image` через `absoluteUrl(siteUrl, SITE_OG_IMAGE)`.
- Якорные секции (`#overview`, `#map`, …) — это не отдельные страницы и в
  sitemap не попадают.
- OG-картинка и шрифты лежат локально; внешних CDN нет.
- `robots.txt` разрешает обход и указывает `Sitemap`.
- `404.html` и `200.html` генерируются Nitro; `src/error.vue` содержит
  `noindex, nofollow`.

## Проверка после сборки

```bash
npm run generate
ls .output/public/index.html .output/public/robots.txt .output/public/sitemap.xml
grep -c "<url>" .output/public/sitemap.xml
grep -o '<meta name="description"[^>]*>' .output/public/index.html
grep -o '<link rel="canonical"[^>]*>' .output/public/index.html
grep -o '<meta property="og:image"[^>]*>' .output/public/index.html
grep -o '<h1' .output/public/index.html | wc -l
```

Полезно пройти по `.output/public/**/*.html` и убедиться, что на каждой
странице один `<h1>`, есть `title`, `description`, canonical и у всех `<img>`
есть `alt`.

## Чеклист

- [ ] У новой страницы есть `usePageSeo` с уникальными title и description
- [ ] На странице ровно один `<h1>`
- [ ] Маршрут добавлен в `APP_PATHS` и `sitemap.xml` (и в пререндер, если нужно)
- [ ] `og:image` — абсолютный адрес через `siteUrl`, `og:type`/`twitter:card` заданы
- [ ] У всех `<img>` есть `alt`
- [ ] `robots.txt` и `sitemap.xml` есть в `.output/public`
- [ ] `npm run generate`, `npm run lint`, `npm run lint:styles` проходят
