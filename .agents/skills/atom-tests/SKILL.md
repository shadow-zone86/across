---
name: atom-tests
description: >-
  Тесты Nuxt-проекта «Атомстрой»: Vitest 4, @nuxt/test-utils, happy-dom,
  колокированные *.test.ts, проверка хелперов, форматтеров и Pinia-сторов.
  Применять при добавлении тестов, настройке vitest, проверке логики сторов,
  данных и конфигов, когда пользователь упоминает Vitest, тесты, coverage.
---

# Атомстрой: тесты

Канонические правила — `README.md`, раздел «Проверки». Стек: Vitest 4,
`@nuxt/test-utils`, `happy-dom`. Компоненты не монтируем: тестируем бизнес-логику.

## Запуск

```bash
npm run test           # один прогон
npm run test:watch     # watch-режим
npm run test:coverage  # покрытие v8 (отчёт в coverage/)
```

Покрытие `src/app/lib` — 100% по statements, branches, functions и lines
(23 теста: `usePageSeo`, `reveal`, `withSharedScss`, `constants`).

`npm run pre-commit` прогоняет `typecheck → lint → lint:styles → test → generate`.

## Где лежат тесты

Тест — рядом с файлом, который проверяет:

```
src/app/stores/ui.ts                         src/app/stores/ui.test.ts
src/entities/project/model/store.ts          src/entities/project/model/store.test.ts
src/entities/project/lib/helpers/*.ts        src/entities/project/lib/helpers/portfolio.test.ts
src/shared/lib/dom/timers.ts                 src/shared/lib/dom/timers.test.ts
src/shared/lib/format/formatNumber.ts        src/shared/lib/format/formatNumber.test.ts
src/shared/lib/url/absoluteUrl.ts            src/shared/lib/url/absoluteUrl.test.ts
```

Include в `vitest.config.ts` — `src/**/*.test.ts`. Отдельной папки `tests/` нет.

Окружение по умолчанию — `node`. Для тестов с DOM добавь docblock
`// @vitest-environment happy-dom` (так сделано в `timers.test.ts`). Nuxt
целиком не поднимаем; при необходимости мокаем композаблы точечно.

## Что тестируем

- Форматтеры и хелперы: `formatNumber`, `formatBlocksCount`,
  `formatProjectsCount`, `absoluteUrl`, `externalLink`, `getProjectStages`,
  `getAtomStationPoint`.
- Агрегаты портфеля: `getPortfolioStats` (13 проектов, 37 энергоблоков,
  37 965 МВт, 9 стран, средняя готовность 68%), `getStatusBreakdown`,
  `getCountryBreakdown`.
- Pinia-сторы: `setActivePinia(createPinia())` в `beforeEach`, проверка
  состояния и действий.
- Таймеры: `vi.useFakeTimers()`, `vi.advanceTimersByTime()`, без реальных
  задержек.

```ts
import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it } from 'vitest';
import { useProjectStore } from './store';

describe('useProjectStore', () => {
  beforeEach(() => setActivePinia(createPinia()));

  it('открывает паспорт проекта и закрывает модальное окно', () => {
    const store = useProjectStore();

    store.openProjectModal('pates');
    expect(store.modalProject?.id).toBe('pates');

    store.closeProjectModal();
    expect(store.modalProject).toBeNull();
  });
});
```

## Правила

- Заголовки `describe` / `it` — по-русски; чистую латиницу в `it`/`test` ловит
  ESLint.
- Один тест — одна проверяемая мысль.
- Моки — только внешние границы (HTTP, браузерные API), не свои модули.
- Snapshot-тесты не использовать без явной необходимости.
- Тест не должен зависеть от порядка других тестов.
- При изменении данных проекта обновляйте ожидаемые агрегаты в
  `portfolio.test.ts` и проверяйте, что тесты отражают новые цифры.

## Чеклист

- [ ] Тест рядом с файлом, имя `*.test.ts`
- [ ] Только бизнес-логика, без монтирования компонентов
- [ ] Стор — через `setActivePinia`
- [ ] Таймеры — через `vi.useFakeTimers()`
- [ ] Заголовки по-русски, проверяется поведение и контракт
- [ ] `npm run test` проходит
