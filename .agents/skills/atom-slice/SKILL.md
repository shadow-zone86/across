---
name: atom-slice
description: >-
  Создание и поддержка срезов FSD в Nuxt-проекте «Атомстрой»: kebab-case папки,
  корневой index.ts, сегменты model/config/lib/ui, SFC + scoped SCSS, public API.
  Применять при добавлении среза, страницы, виджета, кита shared/ui, стора,
  public API, барреля, глубокого импорта.
---

# Атомстрой: срез и public API

Канонические правила — `README.md`, разделы «Архитектура (FSD)» и «Стили и
дизайн-система». Здесь — скелет среза и чеклист.

## Скелет

```
src/widgets/portfolio-map/
  index.ts
  config/constants.ts
  lib/composables/useMapMode.ts      # если нужно
  ui/PortfolioMap.vue                # основной компонент среза
  ui/components/MapStage.vue
  ui/components/ProjectPanel.vue

src/entities/project/
  index.ts
  config/constants.ts                # статусы, геометрия, этапы
  lib/format/formatBlocks.ts
  lib/format/formatBlocks.test.ts
  lib/helpers/getPortfolioStats.ts
  model/types.ts                     # только type / enum
  model/interfaces.ts                # интерфейсы
  model/projects.ts                  # данные
  model/store.ts                     # Pinia-стор сущности
  ui/ProjectCard.vue                 # основной компонент
  ui/components/ProjectStatusBadge.vue
  ui/components/ProjectProgress.vue
```

Правила:

- Имя папки — kebab-case. Снаружи доступен только корневой `index.ts`.
- В `ui/` — один основной компонент среза, остальные в `ui/components/`.
  Самостоятельные переиспользуемые компоненты (`ProjectStatusBadge`,
  `ProjectProgress`) можно экспортировать из `index.ts`.
- `index.ts` есть только у среза и кита `shared/ui`; внутри `lib/`, `model/`,
  `config/` баррелей нет.
- `model/types.ts` — только `type`/`enum`; `model/interfaces.ts` — интерфейсы.
- `config/constants.ts` — константы и копирайт среза. Общие константы — в
  `src/shared/config/` (`site`, `seo`, `navigation`, `taxonomy`).
- `lib/`: `composables/` (`use*`), `helpers/`, `format/`, `validate/`,
  `mappers/`. Файлов в корне `lib/` нет; тест лежит рядом с файлом.
- Пропсы — `interface Props` и `defineProps<Props>()`, значения по умолчанию —
  `withDefaults`. События — `interface Emits` и `defineEmits<Emits>()`.
- Все `ref`, функции и методы — с явными типами; композаблы возвращают
  типизированный контракт.
- Компонент — PascalCase от имени среза: `portfolio-map` → `PortfolioMap`.
- Внутри среза импорты относительные; алиас `@/<layer>/<self>` — уже глубокий
  импорт.

## Public API

```ts
// widgets/portfolio-map/index.ts
export { default as PortfolioMap } from './ui/PortfolioMap.vue';
```

```ts
// entities/project/index.ts
export { default as ProjectCard } from './ui/ProjectCard.vue';
export { default as ProjectStatusBadge } from './ui/components/ProjectStatusBadge.vue';
export { default as ProjectProgress } from './ui/components/ProjectProgress.vue';
export { PROJECTS } from './model/projects';
export { useProjectStore } from './model/store';
export { formatBlocksCount, formatProjectsCount } from './lib/format/...';
export { getPortfolioStats } from './lib/helpers/getPortfolioStats';
export type { Project, ProjectStatus } from './model/...';
```

Не экспортировать приватные хелперы, внутренние компоненты, SCSS и типы,
нужные только внутри среза.

## Страница Nuxt

```vue
<template>
  <div class="home-page">
    <HomeHero />
    <PortfolioMap />
  </div>
</template>

<script setup lang="ts">
import { usePageSeo } from '@/app/lib/composables/usePageSeo';
import { PAGE_CONTENT } from '@/shared/config/seo';
import { HomeHero } from '@/widgets/home-hero';
import { PortfolioMap } from '@/widgets/portfolio-map';

usePageSeo(PAGE_CONTENT.home.title, PAGE_CONTENT.home.description);
</script>
```

Страница не хранит собственные стили и большой UI.

## Чеклист

- [ ] Папка kebab-case, корневой `index.ts` только у среза/кита
- [ ] Основной компонент в `ui/`, вспомогательные — в `ui/components/`
- [ ] Типы и интерфейсы разведены по `types.ts` / `interfaces.ts`
- [ ] Константы — в `config/constants.ts`, общие — в `shared/config`
- [ ] Снаружи только public API, тесты рядом с логикой
- [ ] `npm run lint`, `npm run typecheck`, `npm run test` проходят
