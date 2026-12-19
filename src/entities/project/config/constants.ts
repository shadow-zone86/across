import type { ProjectStatus } from '../model/types';
import type { ProjectStatusMeta } from '../model/interfaces';

// =============================================================================
// Статусы
// =============================================================================

export const PROJECT_STATUS_ORDER: readonly ProjectStatus[] = [
  'operating',
  'construction',
  'preparation',
];

export const PROJECT_STATUS_META: Record<ProjectStatus, ProjectStatusMeta> = {
  operating: {
    id: 'operating',
    label: 'Действует',
    plural: 'Действуют',
    color: 'var(--color-mint)',
    description: 'Станции, которые уже выдают мощность',
  },
  construction: {
    id: 'construction',
    label: 'Строится',
    plural: 'Строятся',
    color: 'var(--color-accent-strong)',
    description: 'Площадки в активной фазе строительства',
  },
  preparation: {
    id: 'preparation',
    label: 'Подготовка',
    plural: 'Готовятся',
    color: 'var(--color-amber)',
    description: 'Проекты на этапе подготовки площадки',
  },
};

// =============================================================================
// Геометрия атомной модели (viewBox 1000 × 700)
// =============================================================================

export const ATOM_CENTER = { x: 500, y: 365 } as const;

export const ATOM_ORBITS: Record<ProjectStatus, { rx: number; ry: number }> = {
  operating: { rx: 190, ry: 132 },
  construction: { rx: 318, ry: 220 },
  preparation: { rx: 445, ry: 305 },
};

// =============================================================================
// Метро-схема (viewBox 1000 × 700)
// =============================================================================

export const METRO_WIDTH = 1000;
export const METRO_HEIGHT = 700;

export const METRO_LINES: Record<ProjectStatus, string> = {
  operating: 'M 70 190 H 270 L 350 270 H 560 L 640 190 H 910',
  construction: 'M 70 545 H 300 L 380 465 H 640 L 720 545 H 930',
  preparation: 'M 360 365 H 640',
};

export const METRO_LINE_BADGES: Record<ProjectStatus, { x: number; y: number; label: string }> = {
  operating: { x: 70, y: 190, label: '1' },
  construction: { x: 70, y: 545, label: '2' },
  preparation: { x: 360, y: 365, label: '3' },
};

// =============================================================================
// Этапы проекта
// =============================================================================

export const PROJECT_STAGE_TITLES: readonly { id: string; title: string; threshold: number }[] = [
  { id: 'site', title: 'Проектирование и подготовка площадки', threshold: 10 },
  { id: 'civil', title: 'Основные строительно-монтажные работы', threshold: 50 },
  { id: 'equipment', title: 'Монтаж оборудования и пусконаладка', threshold: 85 },
  { id: 'launch', title: 'Ввод в эксплуатацию', threshold: 100 },
];

// =============================================================================
// Карта: подписи и лимиты
// =============================================================================

export const ATOM_LABEL_OFFSET_RATIO = 0.04;
