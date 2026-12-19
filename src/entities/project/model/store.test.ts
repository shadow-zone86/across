import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it } from 'vitest';
import { useProjectStore } from './store';

describe('useProjectStore', () => {
  beforeEach(() => setActivePinia(createPinia()));

  it('выбирает проект для карты и игнорирует неизвестный идентификатор', () => {
    const store = useProjectStore();

    expect(store.selectedProject.id).toBe('akkuyu');

    store.selectProject('tianwan');
    expect(store.selectedProject.id).toBe('tianwan');

    store.selectProject('unknown');
    expect(store.selectedProject.id).toBe('tianwan');
  });

  it('открывает паспорт проекта и закрывает модальное окно', () => {
    const store = useProjectStore();

    store.openProjectModal('pates');
    expect(store.modalProject?.id).toBe('pates');
    expect(store.selectedProjectId).toBe('pates');

    store.closeProjectModal();
    expect(store.modalProject).toBeNull();
  });

  it('переносит фокус на карту и закрывает паспорт', () => {
    const store = useProjectStore();

    store.openProjectModal('belarus');
    store.focusProjectOnMap('belarus');

    expect(store.modalProjectId).toBeNull();
    expect(store.selectedProjectId).toBe('belarus');
  });
});
