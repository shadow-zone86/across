---
name: atom-state
description: >-
  Pinia в Nuxt-проекте «Атомстрой»: глобальный UI-стор, стор выбранного проекта
  и модального окна, SSR/SSG, storeToRefs, тесты сторов. Применять при работе с
  состоянием, Pinia, сторами, SSR-гидратацией, модалками и выбором проекта.
---

# Атомстрой: состояние и Pinia

Канонические правила — `README.md`, разделы «Архитектура (FSD)» и «Данные и
карта». Стор-паттерны унаследованы из `fppsr` (setup-стиль, явные типы).

## Где живёт стор

| Состояние | Путь |
|-----------|------|
| Глобальное UI: мобильное меню | `src/app/stores/ui.ts` |
| Доменное состояние: выбранный проект, модалка паспорта | `src/entities/project/model/store.ts` |
| Локальное состояние секции: режим карты, фильтр портфеля, активный сюжет | `ref` в виджете |

Не заводить стор, если состояние нужно одному компоненту, — хватит `ref`.
Сторы `app/stores` разрешены в `widgets` (исключение ESLint); в `entities`,
`shared` и `pages` их импортировать нельзя.

## Формат

```ts
export const useProjectStore = defineStore('project', () => {
  const selectedProjectId = ref<string>(DEFAULT_PROJECT_ID);
  const modalProjectId = ref<string | null>(null);

  const selectedProject = computed<Project>(
    () => getProjectById(selectedProjectId.value) ?? PROJECTS[0]!,
  );

  function selectProject(id: string): void {
    if (getProjectById(id)) {
      selectedProjectId.value = id;
    }
  }

  return { selectedProjectId, modalProjectId, selectedProject, selectProject };
});
```

- `defineStore`, `ref`, `computed` импортируются явно.
- Каждый `ref` — с явным типом; у `computed` тип указывается, если не очевиден.
- Действия — глаголы (`select`, `open`, `close`, `focus`, `toggle`) с явным
  возвращаемым типом.
- Наружу отдаётся только нужный потребителю контракт.
- `storeToRefs` — для реактивного destructuring в компоненте
  (`const { isMobileMenuOpen } = storeToRefs(ui)`).
- Валидировать входные id по данным (`getProjectById`), а не доверять вызову.

## SSR / SSG

- Не хранить в сторе `window`, `document`, `localStorage` при инициализации.
- Начальное состояние одинаково на сервере и клиенте: `selectedProjectId`
  стартует с `'akkuyu'`, `modalProjectId` — с `null`; иначе hydration mismatch.
- DOM-эффекты (скролл, `showModal`, блокировка `body`) — в компонентах и
  композаблах после `isClient()`, не в сторе.
- Побочные эффекты (IntersectionObserver, подписки) — в плагинах
  (`src/app/lib/plugins/reveal.ts`) или в `onMounted` виджета.

## Текущие сторы

- `useUiStore`: `isMobileMenuOpen`, `isAnyOverlayOpen`, `openMobileMenu`,
  `closeMobileMenu`, `toggleMobileMenu`.
- `useProjectStore`: `selectedProjectId`, `modalProjectId`, `selectedProject`,
  `modalProject`, `selectProject`, `openProjectModal`, `closeProjectModal`,
  `focusProjectOnMap`. Последний только меняет id и закрывает модалку;
  прокрутку к карте делает виджет через `scrollToSection('map')`.

## Тесты

```ts
import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it } from 'vitest';
import { useProjectStore } from './store';

describe('useProjectStore', () => {
  beforeEach(() => setActivePinia(createPinia()));

  it('игнорирует неизвестный идентификатор', () => {
    const store = useProjectStore();
    store.selectProject('unknown');
    expect(store.selectedProject.id).toBe('akkuyu');
  });
});
```

## Чеклист

- [ ] Стор в правильном слое
- [ ] Setup-стиль, явные импорты и типы
- [ ] Действия-глаголы, минимальный публичный контракт
- [ ] `storeToRefs` в компонентах
- [ ] Нет браузерных API при инициализации, гидратация совпадает
- [ ] `npm run test` проходит
