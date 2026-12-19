import type { MapMode, IconName } from '@/shared/model/types';

export interface MapModeOption {
  id: MapMode
  label: string
  hint: string
  icon: IconName
}

export const MAP_MODE_OPTIONS: readonly MapModeOption[] = [
  { id: 'atom', label: 'Атом', hint: 'Орбитальная модель по статусам', icon: 'atom' },
  { id: 'metro', label: 'Метро', hint: 'Линейная схема проектов', icon: 'map' },
];

export const MAP_HINT = 'Схема не в масштабе. Выберите станцию, чтобы открыть карточку проекта.';
