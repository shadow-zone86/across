---
name: atom-ui
description: >-
  UI-правила «Атомстроя»: BEM-классы, Vue SFC, scoped SCSS, тёмная палитра
  Росатома и миксины из src/app/styles, адаптив, hover-only, a11y, киты
  shared/ui, иконки AppIcon, директива v-reveal, нативные dialog-модалки.
  Применять при вёрстке страниц и компонентов, работе со стилями, токенами,
  адаптивом, доступностью, когда пользователь упоминает BEM, SCSS, палитру,
  миксины, UI.
---

# Атомстрой: UI, BEM и SCSS

Канонические правила — `README.md`, разделы «Стили и дизайн-система» и
«Медиа и источники». Стек: Vue 3 SFC + `<style scoped lang="scss">`;
CSS Modules, Tailwind и CSS-in-JS не используются.

Порядок блоков в SFC: **`<template>` → `<script setup>` → `<style>`**.

## BEM

- Блок — kebab-case имя компонента: `home-hero`, `map-stage`, `app-button`.
- Элемент — `block__element`: `home-hero__title`, `map-stage__station`.
- Модификатор — `block--modifier` / `block__element--modifier`:
  `map-stage--metro`, `map-stage__station--active`, `app-button--primary`.
- Один SFC — один блок. Вложенность селекторов — не больше одного уровня плюс
  допустимые вложенные состояния (`.block:hover .block__element`).
- Состояние — модификатором или `data-*`/`aria-*`, не случайным классом.
- Повторяющиеся элементы — через `v-for`; данные — в `config/constants.ts`.
- `v-if` и `v-for` на одном элементе не совмещаем: общий `v-if` — на `<template>`.

## Токены и миксины

- Цвета — только `$color-*` / CSS-переменные из `src/app/styles/_theme.scss`.
  `_palette.scss` — алиасы на `var(--color-*)`. Hex и `rgba()` в `.vue`
  запрещены (Stylelint `color-no-hex`, ревью — для `rgb()`).
  Новый оттенок заводится в `_theme.scss` и `_palette.scss`.
- Палитра бренда: `#1f2466` navy, `#007dd9` blue, `#4a96d2` sky, `#3c3c3b`
  текст; акценты темы: `--color-accent-strong` `#66d9ff`, `--color-mint`,
  `--color-amber`, `--color-violet`.
- Отступы — `$spacing-*`, размеры шрифта — `$font-size-*` или
  `$font-size-fluid-*`, радиусы — `$radius-*`, контейнер — `AppContainer`
  (`$container-max-width: 1320px`).
- Тайминги — `$duration-*`, `$ease-standard`; z-index — `$z-index-*`.
- Миксины: `flex`/`flex-col`/`flex-between`, `padding`/`margin`,
  `media-max-*`/`media`, `transition`, `overlay`/`absolute-center`, `a11y`
  (`touch-target`, `focus-ring`, `visually-hidden`, `motion-reduce`,
  `motion-safe`), `interactive` (`hover-only`, `interactive-hover`), `cards`
  (`glass-panel`, `surface-card`, `card-lift`, `cards-grid`), `heading`
  (`gradient-text`, `eyebrow`), `link-arrow`.
- Общие `@use` подмешиваются через `withSharedScss`; дублировать их в SFC не
  нужно. `scss`-файлы с миксинами сами импортируют зависимости, которые
  используют (`@use 'interactive' as *;` и т. п.).

## Разметка и доступность

- Интерактив — `<button>` или `<a>`, не `<div @click>`.
- Иконка-кнопка — `aria-label`; раскрытие — `aria-expanded` + `aria-controls`.
- Фокус — `:focus-visible` с `@include focus-ring`.
- Зона нажатия — `@include touch-target(...)` (не меньше 44×44 у основных
  кнопок; исключения — компактные пилюли/чипсы 38–42px).
- У `<img>` всегда есть `alt`: содержательный или `alt=""` + `aria-hidden` для
  декоративных. У видео-фона — `aria-hidden="true"`, `tabindex="-1"`.
- Hover — только `@include hover-only { &:hover { ... } }` или
  `interactive-hover`.
- Многострочная обрезка — `-webkit-line-clamp` и стандартный `line-clamp` с
  тем же числом.
- `prefers-reduced-motion`: отключать анимации (`motion-reduce`) и прятать
  видео-фоны (см. `HomeHero`, `MediaStories`, `AtomScene`).
- `!important` не использовать. `max-width` на контентных блоках не задавать
  (исключения — hero-текст и колонка бренда в подвале).

## Иконки и иллюстрации

- Иконки — только `AppIcon`; символы — в `AppIconSprite`, подключённом один
  раз в `layouts/default.vue`. Новый символ: имя в `ICON_NAMES`
  (`src/shared/config/taxonomy.ts`) + `<symbol id="icon-...">` в спрайте.
- Inline-`<svg>` в компонентах запрещён. Исключения — самостоятельные
  иллюстрации/брендинг: `AtomScene` (атом в hero) и `AppLogo` (знак).
- Иконки в кнопках — `AppIcon`, а не текстовые `×`, `←`, `→`; круглая
  иконка-кнопка — flex-центровка, `padding: 0`, `border: 0`.

## Shared UI

- Кит — `src/shared/ui/<Kit>/`: `index.ts`, `<Kit>.vue`. Импорт только
  `@/shared/ui/<Kit>`.
- `AppButton` — CTA (primary/secondary/ghost, размеры sm/md/lg, icon,
  iconPosition, block); поддерживает `href` (якорь/внешняя) и `to` (NuxtLink).
- `AppLink` — внешние и служебные ссылки, `external` добавляет иконку.
- `AppContainer` — ширина контента; `AppSectionHeader` — индекс, eyebrow,
  слот `title`, описание, слот `actions`.
- `AppModal` — нативный `<dialog>`: `showModal()` при `open`, закрытие по Esc
  (`cancel`), клику по backdrop и кнопке; `body:has(dialog[open])` блокирует
  прокрутку. Контент модалки передаётся в слот.
- `AppLogo` — знак + wordmark; `compact`/`staticLogo` для вариантов.

## Появление при прокрутке

- Директива `v-reveal`: `src/app/lib/plugins/reveal.ts`, стили в
  `base.scss`, константы в `src/app/config/constants.ts`.
- Навешивать на секции, крупные блоки, карточки, панели. Свои
  IntersectionObserver для появления не писать.
- Уже видимые при загрузке элементы не прячутся; при `prefers-reduced-motion`
  анимации нет.
- CSS-анимации, завязанные на `[data-reveal='visible']`, не использовать для
  контента, который виден сразу: директива не выставляет атрибут таким
  элементам. Для полос используйте `@keyframes` (см. `CountryBars`).

## Карта и специальные визуальные паттерны

- Координаты станций — в `viewBox 1000 × 700`; контейнер карты сохраняет
  `aspect-ratio: 1000 / 700`, иначе HTML-кнопки разъедутся с SVG.
- Подписи станций — `label-left/right/top/bottom`; на мобильных показывается
  только подпись активной станции + горизонтальные пилюли выбора.
- Цвет статуса передаётся через CSS-переменную `--station-color` / `--status-color`.

## Чеклист

- [ ] Классы по BEM, без глубокой вложенности
- [ ] Только токены и миксины, нет hex/rgb в `.vue`
- [ ] `npm run lint:styles` и `npm run lint` проходят
- [ ] Hover — под `hover-only`/`interactive-hover`
- [ ] Адаптив через `media-max-*`, мобильная версия перестроена, а не ужата
- [ ] `aria-*`, фокус, `alt`, `prefers-reduced-motion`
- [ ] Иконки — через `AppIcon`/спрайт, новых inline-`<svg>` нет
- [ ] Модалки — через `AppModal` (`<dialog>`), закрываются по Esc и backdrop
- [ ] Новые секции и карточки получают `v-reveal`
- [ ] У нового кита `shared/ui` — `index.ts` и явный публичный API
