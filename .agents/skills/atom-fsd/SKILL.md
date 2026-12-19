---
name: atom-fsd
description: >-
  Feature-Sliced Design для Nuxt-проекта «Атомстрой»: слои src/app, src/pages,
  src/widgets, src/entities, src/shared, граф импортов, композиция страниц,
  Nuxt-роутинг и Pinia. Применять при добавлении срезов, страниц, виджетов,
  проверке импортов и когда пользователь упоминает FSD, слои, срезы, виджеты,
  public API, SOLID, DRY, KISS.
---

# Атомстрой: FSD в Nuxt

Канонические правила — `README.md`, разделы «Архитектура (FSD)», «Данные и
карта», «SEO». Здесь — быстрый граф импортов и чеклист.

## Слои и папки

- `src/app` — `app.vue`, `error.vue`, `layouts`, `config`, `lib`, `stores`, `styles`.
- `src/pages` — маршруты и композиция (сейчас только `index.vue`).
- `src/widgets` — крупные блоки: `site-header`, `home-hero`, `portfolio-map`,
  `portfolio-analytics`, `portfolio-grid`, `media-stories`, `site-footer`.
- `src/entities` — доменные сущности: `project`.
- `src/shared` — `ui`, `lib`, `config`, `model`.
- Слоя `processes` и `features` нет. Фильтр портфеля — состояние секции
  `portfolio-grid`, выбор проекта и модалка — стор сущности `project`,
  мобильное меню — глобальный `useUiStore`. Не создавать пустые срезы.

## Граф импортов

```
pages    → widgets, entities, shared, app/lib/composables
widgets  → entities, shared, app/stores (исключение ESLint)
entities → shared
shared   → shared + npm
```

Запрещено:

- импорт вверх по слоям;
- `widget → widget`, `entity → entity`, `page → page` (кроме файлов своего среза);
- глубокие импорты чужого среза — только `@/widgets/<slice>`,
  `@/entities/project`, `@/shared/ui/<Kit>`;
- `*.vue` из чужого среза напрямую, минуя `index.ts`;
- вложенные `index.ts` внутри `lib/`, `model/`, `config/`, `ui/`.

Соседние срезы склеивает widget или page через props, слоты, события и
разрешённые сторы. `v-reveal` навешивается на корень секции, карточку или
обёртку; уже видимые при загрузке элементы не прячутся.

## Nuxt-специфика

- `src/pages/index.vue` — только SEO (`usePageSeo`) и порядок виджетов.
- `src/app/layouts/default.vue` — skip-link, `AppIconSprite`, `SiteHeader`,
  `<main id="main">`, `SiteFooter`.
- Плагины — только `src/app/lib/plugins` (`dir.plugins` в `nuxt.config.ts`);
  клиентский плагин `reveal.ts` регистрирует директиву `v-reveal`.
- Компоненты не автоимпортируются: только явные импорты через public API.
- Якоря внутри страницы — `<a href="#...">`; CTA — `AppButton href="#..."`;
  внешние ссылки — `AppLink`; внутренние маршруты — `NuxtLink`.
- Скролл к секции — `scrollToSection` из `@/shared/lib/dom/scrollToSection`.
- Действия с DOM (native dialog, IntersectionObserver, scroll) — после
  проверки `isClient()` из `@/shared/lib/dom/env`.

## Композиция

1. **Page** — маршрут, SEO, порядок виджетов.
2. **Widget** — секция экрана: разметка, локальное состояние секции, слоты.
3. **Entity** — `Project` (типы, данные, стор, UI-киты карточки, хелперы).
4. **Shared** — киты, токены, утилиты, конфиги без домена.

## Чеклист

- [ ] Импорты только вниз или внутри своего среза
- [ ] Снаружи — только `index.ts` среза
- [ ] Страница тонкая, UI — в виджетах
- [ ] Нет `widget → widget`, `entity → entity`, `page → page`
- [ ] Нет пустых срезов «на будущее»
- [ ] `npm run lint` и `npm run typecheck` проходят
