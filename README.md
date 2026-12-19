# Атомстрой — инфопанель строительства

Демонстрационная фронтенд-инфопанель строительного комплекса Росатома.
Один экран-история: сколько объектов строится, где они находятся, насколько
готовы и как выглядит стройка в движении.

Дизайн-концепция — **«Атомный контур»**: один и тот же портфель из 13 проектов
показан в двух измерениях — как атом с тремя электронными оболочками
(действующие, строящиеся, готовящиеся станции) и как метро-схема с тремя
линиями. Переключатель «Атом / Метро» находится в секции карты.

> Это демо-стенд. Показатели, сроки и статусы агрегированы из открытых
> источников и носят иллюстративный характер. Бэкенда нет: SSG-сборка,
> все данные и медиа лежат в репозитории.

## Стек

- **Nuxt 4.7** (SSG, `ssr: true`, `nuxt generate`), Vue 3.5, vue-router;
- **TypeScript strict**, **Pinia**;
- **SCSS**: BEM, scoped-стили, CSS-переменные темы, миксины;
- **FSD**: `app → pages → widgets → entities → shared`, без слоя `features`
  (действий вне секций пока нет);
- **ESLint 10** (границы FSD, запрет вложенных `index.ts`, cspell, запрет
  прямых таймеров), **Stylelint** (BEM-pattern, запрет hex в `.vue`),
  **Vitest 4**;
- шрифт **Rosatom** (RST55 / RST75, ParaType) лежит локально в `public/fonts`;
- медиа (WebP, MP4/WebM) — локально в `public/media`, без внешних CDN и API
  в рантайме.

## Быстрый старт

Требуется Node.js `^22.22.3 || ^24.15.0 || >=26`.

```bash
npm install
npm run dev        # http://127.0.0.1:3000
```

Если npm 10 падает на разрешении peer-зависимостей при первой установке:

```bash
npm install --legacy-peer-deps
```

`package-lock.json` уже зафиксирован, поэтому `npm ci` в CI/на чистой машине
поднимает те же версии.

## Скрипты

```bash
npm run dev              # dev-сервер
npm run build            # серверная сборка Nuxt
npm run generate         # статическая сборка в .output/public
npm run preview          # просмотр собранной статики
npm run typecheck        # nuxt typecheck
npm run lint             # eslint .
npm run lint:fix
npm run lint:styles      # stylelint "src/**/*.{vue,scss}"
npm run lint:styles:fix
npm run test             # vitest run
npm run test:watch
npm run test:coverage    # покрытие v8 (отчёт в coverage/)
npm run pre-commit       # typecheck → lint → lint:styles → test → generate
```

## Архитектура (FSD)

```
src/
  app.vue                       точка входа Nuxt
  error.vue                     404 с noindex
  app/
    layouts/default.vue         skip-link, спрайт иконок, шапка, main, подвал
    config/constants.ts         константы v-reveal
    lib/
      composables/usePageSeo.ts SEO страницы
      plugins/reveal.ts         директива v-reveal (IntersectionObserver)
      scss/                     withSharedScss и список общих @use
    stores/ui.ts                глобальный UI-стор (мобильное меню)
    styles/                     тема, палитра, шкалы, миксины, base
  pages/index.vue               единственный маршрут: SEO + композиция виджетов
  widgets/
    site-header/                фиксированная шапка, scroll-spy, прогресс, drawer
    home-hero/                  видео-фон, H1, CTA, AtomScene, карточка в фокусе, KPI
    portfolio-map/              карта «Атом / Метро» + панель выбранного проекта
    portfolio-analytics/        бенто: донат, страны, готовность, вехи
    portfolio-grid/             фильтры, сетка ProjectCard, модальный паспорт
    media-stories/              бегущая строка, видео-сюжеты, VideoModal
    site-footer/                CTA, навигация, источники, дисклеймер
  entities/project/
    config/constants.ts         статусы, геометрия атома и метро, этапы
    lib/format/                 formatBlocks, formatProjects
    lib/helpers/                статистика, срезы, этапы, координаты станций
    model/types.ts | interfaces.ts | projects.ts | store.ts
    ui/ProjectCard.vue + ui/components/ProjectProgress.vue, ProjectStatusBadge.vue
  shared/
    config/                     site, seo, navigation, taxonomy, constants
    lib/dom/                    env, timers, useDismissable, scrollToSection
    lib/format/                 formatNumber
    lib/url/                    absoluteUrl, externalLink
    model/                      IconName, MapMode, AppPaths, MediaStory
    ui/                         AppButton, AppContainer, AppIcon, AppIconSprite,
                                AppLink, AppLogo, AppModal, AppSectionHeader
server/routes/                  robots.txt.ts, sitemap.xml.ts (пререндерятся)
public/                         fonts, favicon/иконки, media, images/og-cover.jpg
.agents/skills/                 скиллы atom-* для агентов
```

### Граф импортов

```
pages    → widgets, entities, shared, app/lib/composables
widgets  → entities, shared (исключение ESLint: app/stores)
entities → shared
shared   → shared + npm
```

Запрещено: импорт вверх, глубокие импорты чужого среза, `widget → widget`,
`entity → entity`, `page → page`, вложенные `index.ts` (кроме корневых
`index.ts` срезов и китов `shared/ui`). Проверяется `npm run lint`.

### Композиция

1. **Page** — маршрут, SEO, порядок виджетов.
2. **Widget** — крупный блок экрана; соседние сущности склеивает через стор,
   props и события. Другие виджеты не импортирует.
3. **Entity `project`** — типы, данные, стор выбранного проекта, карточка,
   бейдж статуса, прогресс, хелперы и их тесты.
4. **Shared** — киты, токены, утилиты, конфиги без домена.

Слой `features` не создан: фильтр портфеля живёт внутри виджета
`portfolio-grid` (это состояние одной секции), выбор проекта на карте и
открытие паспорта — доменное состояние сущности `project`. Глобальное
состояние — только `useUiStore` (мобильное меню).

## Стили и дизайн-система

- SFC: `<template>` → `<script setup>` → `<style scoped lang="scss">`.
- BEM: `block`, `block__element`, `block--modifier`; классы проверяет
  Stylelint (`selector-class-pattern`).
- Палитра — фирменные цвета Росатома: `#1f2466` (navy), `#007dd9` (blue),
  `#4a96d2` (sky), `#3c3c3b` (текст в светлой версии). В тёмной теме
  «Атомный контур» добавлены `#2f9bff` / `#66d9ff` (электрик), `#43e0b0`
  (действующие), `#ffc46b` (подготовка), `#9c8bff` (декор).
- Значения цветов — только в `src/app/styles/_theme.scss` (CSS custom
  properties). `_palette.scss` — алиасы `$color-*` на `var(--color-*)`.
  В `.vue` запрещены hex (Stylelint) и `rgba()` — для прозрачных оттенков
  есть токены `$color-white-08`, `$color-accent-24`, `$color-bg-deep-60` и т. д.
- Шкалы и радиусы — `_variables.scss`; миксины — `src/app/styles/mixins/`.
  Общие `@use` подмешиваются в каждый SFC через `withSharedScss`
  (`nuxt.config.ts` → `vite.css.preprocessorOptions.scss.additionalData`).
- Hover — только через `hover-only` / `interactive-hover`.
- `prefers-reduced-motion`: отключаются `v-reveal`, анимации атома, видео-фоны,
  параллакс-подобные эффекты; `v-reveal` описан в `base.scss`.
- Иконки — `AppIcon` + спрайт `AppIconSprite`. Иллюстрации (атом в hero,
  логотип) — отдельные компоненты с SVG.
- Модальные окна — нативный `<dialog>` + `showModal()` в `AppModal`,
  закрытие по Esc, клику по backdrop и кнопке; `body:has(dialog[open])`
  блокирует прокрутку.
- Адаптив: контрольные точки `560 / 768 / 1024 / 1200 / 1440`.
  На мобильных карта показывает подписи только у активной станции и
  дублирует выбор горизонтальным списком пилюль; меню — полноэкранный drawer.

Тёмная тема — основная и единственная в прототипе; переключатель темы не
делали, чтобы не размывать визуальный концепт. Токены уже разведены по
CSS-переменным, так что светлая тема добавляется в `_theme.scss` без правок
компонентов.

## Данные и карта

Данные — `src/entities/project/model/projects.ts`, тип `Project`:

```ts
{
  id, name, shortName, status: 'operating' | 'construction' | 'preparation',
  country, countryCode, city, capacityMw, blocks, reactor, progress,
  startYear, launchLabel, description, tags, image, imageAlt, photoCredit,
  atomAngle,               // угол на орбите, 0° — вправо, против часовой? (y вниз)
  metro: { x, y, labelPosition } // координаты в viewBox 1000 × 700
}
```

- **Атом**: `status` задаёт орбиту (`ATOM_ORBITS`), `atomAngle` — позицию.
  Координаты станции считает `getAtomStationPoint`; подпись ставится слева
  или справа от точки (сверху/снизу — для станций по центру).
- **Метро**: линии — `METRO_LINES` (SVG-пути в viewBox `1000 × 700`), бейджи
  линий — `METRO_LINE_BADGES`, станции — `metro.x/y`, подпись — `labelPosition`.
- **KPI и аналитика** считаются из массива: `getPortfolioStats`,
  `getStatusBreakdown`, `getCountryBreakdown`, `getProjectStages`.
  Сейчас: 13 проектов, 37 энергоблоков, 38,0 ГВт, 9 стран, 5 действующих,
  6 строящихся, 2 готовящихся, средняя готовность строящихся 68%.
- **Выбранный проект и модалка** — `useProjectStore`:
  `selectedProjectId`, `modalProjectId`, `selectProject`, `openProjectModal`,
  `closeProjectModal`, `focusProjectOnMap`.
- **«Показать на карте»** из паспорта: `focusProjectOnMap(id)` +
  `scrollToSection('map')`.

### Как добавить проект

1. Положите WebP 1280×800 в `public/media/projects/<id>.webp`.
2. Добавьте объект в `PROJECTS` с уникальным `id`, углом `atomAngle` и
   координатами `metro` (не ставьте станции ближе ~90 единиц друг к другу).
3. Проверьте, что подпись не пересекается с соседями в обоих режимах.
4. Обновите ожидаемые агрегаты в
   `src/entities/project/lib/helpers/portfolio.test.ts` (если цифры изменились).
5. Для новой страны/статуса — проверьте `getCountryBreakdown` и цвета.

## SEO

- `usePageSeo(title, description)` в `src/pages/index.vue`; заголовок и
  описание — из `PAGE_CONTENT` (`src/shared/config/seo.ts`).
- `src/app.vue` задаёт canonical, `og:url`, `og:site_name`, `og:locale`,
  `og:image` (абсолютный URL из `runtimeConfig.public.siteUrl`).
- `SITE_URL` по умолчанию `https://atomstroy.example`; переопределяется
  `NUXT_PUBLIC_SITE_URL`.
- Один `<h1>` на странице (hero), остальные заголовки — `<h2>`/`<h3>`.
- У всех `<img>` есть `alt`; у декоративных видео/сцен — `aria-hidden`.
- `server/routes/robots.txt.ts` и `server/routes/sitemap.xml.ts`
  пререндерятся в статику (`nitro.prerender.routes`).
- `src/error.vue` — 404 с `noindex, nofollow`.
- Шрифты и OG-картинка — локально; `public/images/og-cover.jpg` 1200×630.

## Медиа и источники

Все медиа скачаны в `public/media` и оптимизированы локально (`magick`,
`ffmpeg`): WebP для фото/постеров, H.264 MP4 + VP9 WebM для видео, без звука.

### Фото проектов (Wikimedia Commons)

| Проект | Автор / источник | Лицензия |
|--------|------------------|----------|
| Аккую | Rosatom Digital Press Office / АО «Аккую Нуклеар» | CC BY 4.0 |
| Курская АЭС-2 (фото Курской АЭС) | Dmitriy 92 | CC BY-SA 4.0 |
| Ленинградская АЭС-2 | Екатерина Борисова | CC BY-SA 4.0 |
| Белорусская АЭС | Bdx | CC0 |
| ПАТЭС «Академик Ломоносов» | Elena Dider | CC BY-SA 4.0 |
| Тяньваньская АЭС | WPTO | CC BY 4.0 |
| Белоярская АЭС | Александра Золотова | CC BY-SA 4.0 |
| Руппур | Jusujon1980 | CC BY-SA 4.0 |
| Эд-Дабаа | Пресс-служба Президента России | CC BY 4.0 |
| Куданкулам | indiawaterportal.org | CC BY-SA 2.0 |
| Пакш (машинный зал) | IAEA Imagebank | CC BY-SA 2.0 |
| Бушер | Paolo Contri / IAEA Imagebank | CC BY-SA 2.0 |
| БРЕСТ-ОД-300 (обложка) | Mixkit, иллюстративное фото | Mixkit Free License |

Подпись к фото показывается в панели проекта и в паспорте. Для Курской
АЭС-2, Пакш-II и БРЕСТ-ОД-300 использованы иллюстративные изображения
(действующая станция / машинный зал / стройка), а не хроника конкретной
площадки.

### Видео (Mixkit, бесплатная лицензия)

- hero-фон: `power plant` (id 4320), 1080p, 11 с, без звука;
- «Монтаж и сварка»: id 47293, 720p, 8 с;
- «Стройка с высоты»: id 31450, 720p, 9 с;
- «Закат на площадке»: id 3971, 720p, 8 с.

## Скиллы для агентов

Канонический источник правил — этот README. `AGENTS.md` — краткий индекс,
`.agents/skills/*/SKILL.md` — чеклисты. Каталог подключён в `opencode.json`.

- `atom-fsd` — слои, импорт-граф, композиция, Nuxt-специфика;
- `atom-slice` — скелет среза, public API, типы;
- `atom-ui` — BEM, SCSS, токены, адаптив, a11y, киты, иконки;
- `atom-state` — Pinia и SSR;
- `atom-tests` — Vitest, колокированные тесты;
- `atom-seo` — метатеги, canonical, sitemap и пререндер.

Скиллы и правила адаптированы из проекта `fppsr` (та же связка Nuxt 4 SSG +
FSD + SCSS/BEM + Pinia + Vitest): имена скиллов заменены на `atom-*`,
палитра и тема — на фирменные цвета Росатома, контент — на данные портфеля.

## Проверки

```bash
npm run typecheck
npm run lint
npm run lint:styles
npm run test
npm run generate
```

`npm run pre-commit` прогоняет всё это одной командой.

После `npm run generate` проверьте статику:

```bash
ls .output/public/index.html .output/public/robots.txt .output/public/sitemap.xml
grep -c '<url>' .output/public/sitemap.xml
grep -o '<link rel="canonical"[^>]*>' .output/public/index.html
grep -o '<meta property="og:image"[^>]*>' .output/public/index.html
```

## Осознанные отличия от правил fppsr

- Тема одна (тёмная), без `features/theme-switcher` и куки темы.
- Нет Storybook и `@nuxt/content`: контент — типизированный TS-массив,
  медиа — в `public/media`.
- Якорные ссылки внутри страницы — обычные `<a href="#...">`; `NuxtLink`
  используется для внутренних маршрутов, `AppLink` — для внешних.
- Лимит `max-lines` для `.vue` поднят до 430 строк (дизайн-тяжёлые SFC);
  для `MapStage.vue` — 700, для `projects.ts` лимит отключён. Остальные
  правила ESLint (границы FSD, public API, таймеры, cspell, точки с запятой,
  русские названия тестов) действуют без послаблений.
- ESLint-правило «таймеры только через `createTimeout`» сохранено; для
  `requestAnimationFrame` ограничений нет (используется в скролл-прогрессе и
  count-up).
