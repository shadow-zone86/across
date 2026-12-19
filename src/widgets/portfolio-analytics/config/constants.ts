import type { ProjectStatus } from '@/entities/project';

export const STATUS_LINE_COLORS: Record<ProjectStatus, string> = {
  operating: 'var(--color-mint)',
  construction: 'var(--color-accent)',
  preparation: 'var(--color-amber)',
};

export interface MilestoneItem {
  id: string
  year: string
  title: string
  projectId: string
  status: ProjectStatus
}

export const MILESTONES: readonly MilestoneItem[] = [
  {
    id: 'akkuyu-1',
    year: '2026',
    title: 'Плановый пуск первого энергоблока',
    projectId: 'akkuyu',
    status: 'construction',
  },
  {
    id: 'ruppur-1',
    year: '2026',
    title: 'Ввод первого энергоблока в эксплуатацию',
    projectId: 'ruppur',
    status: 'construction',
  },
  {
    id: 'kursk-2-1',
    year: '2027',
    title: 'Плановый пуск первого блока ВВЭР-ТОИ',
    projectId: 'kursk-2',
    status: 'construction',
  },
  {
    id: 'brest-300',
    year: '2027',
    title: 'Опытный пуск энергокомплекса IV поколения',
    projectId: 'brest-od-300',
    status: 'construction',
  },
];
