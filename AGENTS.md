# AGENTS.md

Инструкции для ИИ-агентов (opencode, Cursor, Codex и др.) в репозитории
**across** — демо-инфопанель строительства Росатома «Атомстрой».

Стек: Nuxt 4 (SSG), Vue 3, TypeScript, Pinia, SCSS, BEM, FSD.

## Источник правил

`README.md` — канонический источник правил и архитектуры. Этот файл — краткий
индекс для агента, а `.agents/skills/*/SKILL.md` — чеклисты и специфика задач.
При расхождении верен README. Перед изменениями открой в README разделы
«Архитектура (FSD)», «Стили и дизайн-система», «Данные и карта», «SEO»,
«Медиа и источники» и «Проверки».

## Скиллы проекта

Скиллы лежат в `.agents/skills/` (папка kebab-case + `SKILL.md` с frontmatter
`name` и `description`). Перед задачей по теме открой нужный `SKILL.md`:

| Скилл | Применять, когда |
|-------|------------------|
| `.agents/skills/atom-fsd/SKILL.md` | слои FSD, граф импортов, композиция страниц и виджетов, Nuxt-роутинг, SOLID/DRY/KISS/YAGNI |
| `.agents/skills/atom-slice/SKILL.md` | новый срез, public API, `index.ts`, сегменты, страница Nuxt |
| `.agents/skills/atom-ui/SKILL.md` | BEM, scoped SCSS, токены, миксины, адаптив, a11y, `shared/ui`, иконки, `v-reveal` |
| `.agents/skills/atom-state/SKILL.md` | Pinia: глобальный UI-стор, стор выбранного проекта, SSR |
| `.agents/skills/atom-tests/SKILL.md` | Vitest, колокированные тесты, покрытие бизнес-логики |
| `.agents/skills/atom-seo/SKILL.md` | SEO: title и description, canonical, Open Graph, h1 и alt, ЧПУ, `robots.txt`, `sitemap.xml`, пререндер |

## Ключевые ограничения

- Импорты — только вниз по слоям или внутри своего среза. Исключения ESLint:
  `pages → @/app/lib/composables/**`, `widgets → @/app/stores/**`.
- Снаружи среза — только корневой `index.ts`. Внутри `lib/`, `model/`, `config/`
  баррелей нет.
- Компоненты среза — в `ui/`: основной компонент в корне `ui/`, остальные — в
  `ui/components/`. Исключения — `pages` и `shared/ui`.
- Страница Nuxt тонкая: SEO и композиция виджетов; большой UI — в `widgets`.
- Стили — `<style scoped lang="scss">` и BEM. Порядок блоков SFC:
  `<template>` → `<script setup>` → `<style>`. Только токены из
  `src/app/styles`, без сырых `hex`/`rgba` в компонентах.
- Иконки — `AppIcon` и общий спрайт `AppIconSprite`; inline-`<svg>` в
  компонентах не пишем. Новый символ добавляется в `ICON_NAMES`
  (`src/shared/config/taxonomy.ts`) и в `<symbol>` спрайта. Исключения —
  иллюстрации (`AtomScene`) и логотип (`AppLogo`).
- Ссылки: якоря по странице — `<a href="#...">`, внешние — `AppLink`, CTA —
  `AppButton`, ширина — `AppContainer`.
- Таймеры — только `createTimeout` из `src/shared/lib/dom/timers`; прямые
  `setTimeout`/`setInterval` запрещает ESLint. Для скролла к секции —
  `scrollToSection` из `src/shared/lib/dom/scrollToSection`.
- Состояние: `ref` для локального, Pinia — когда нужно нескольким местам.
  `storeToRefs` в компонентах, setup-стиль сторов.
- SEO: на главной `usePageSeo`, уникальные title и description, один `<h1>`,
  `alt` у изображений. Новый маршрут — в `APP_PATHS` и `PAGE_CONTENT`.
- Точки с запятой обязательны в `.ts` и блоках `<script>` Vue
  (`@stylistic/semi`); JS/MJS-конфиги остаются в стиле Nuxt без `;`.
- Типы: `model/types.ts` — только `type` и `enum`; интерфейсы — в
  `model/interfaces.ts`. Пропсы и события — `interface Props`/`interface Emits`
  в файле компонента.
- Константы — в `config/constants.ts` среза; общие — в тематических модулях
  `src/shared/config/`. Данные проектов — в
  `src/entities/project/model/projects.ts`.
- Новые зависимости — только под реальную задачу (YAGNI).
- Скиллы и инструкции для агентов — только в `.agents/`. Не добавлять `.cursor/`.

## Команды

```bash
npm run dev            # разработка
npm run generate       # статическая сборка в .output/public
npm run preview        # просмотр собранной статики
npm run typecheck      # проверка типов
npm run lint           # ESLint: код, границы FSD, орфография
npm run lint:fix       # автоисправление ESLint
npm run lint:styles    # Stylelint: SCSS и SFC
npm run lint:styles:fix
npm run test           # тесты (Vitest)
npm run test:watch
npm run test:coverage  # покрытие v8 (отчёт в coverage/)
npm run pre-commit     # typecheck → lint → lint:styles → test → generate
```

## Ключевые файлы

- `src/pages/index.vue` — единственный маршрут, композиция виджетов.
- `src/widgets/home-hero` — hero с фоновым видео, атомной сценой и KPI.
- `src/widgets/portfolio-map` — интерактивная карта «Атом / Метро» и панель проекта.
- `src/widgets/portfolio-analytics` — бенто-аналитика портфеля.
- `src/widgets/portfolio-grid` — фильтры, сетка карточек, модальный паспорт проекта.
- `src/widgets/media-stories` — бегущая строка и видеосюжеты.
- `src/entities/project` — модель проекта, данные, стор, карточка, прогресс, бейдж.
- `src/shared/ui` — киты `AppButton`, `AppContainer`, `AppIcon`, `AppIconSprite`,
  `AppLink`, `AppLogo`, `AppModal`, `AppSectionHeader`.
- `src/app/styles` — тема, палитра, шкалы, миксины, base.
- `src/app/lib/plugins/reveal.ts` — директива `v-reveal`.

## Проверка

```bash
npm run typecheck && npm run lint && npm run lint:styles && npm run test && npm run generate
```

После сборки проверить в `.output/public`: `index.html`, `robots.txt`,
`sitemap.xml`, `media/`, `fonts/`, `favicon.svg`, `images/og-cover.jpg`.
