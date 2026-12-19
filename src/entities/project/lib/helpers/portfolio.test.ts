import { describe, expect, it } from 'vitest';
import type { Project } from '../../model/interfaces';
import { PROJECTS } from '../../model/projects';
import { formatBlocksCount } from '../format/formatBlocks';
import { formatProjectsCount } from '../format/formatProjects';
import { getAtomStationPoint } from './getAtomStationPoint';
import { getAverageProgress } from './getAverageProgress';
import { getCountryBreakdown } from './getCountryBreakdown';
import { getPortfolioStats } from './getPortfolioStats';
import { getProjectById } from './getProjectById';
import { getProjectStages } from './getProjectStages';
import { getStatusBreakdown } from './getStatusBreakdown';

const baseProject = PROJECTS[0]!;

function makeProject(overrides: Partial<Project>): Project {
  return { ...baseProject, ...overrides };
}

describe('getPortfolioStats', () => {
  it('считает агрегаты портфеля по всем проектам', () => {
    const stats = getPortfolioStats();

    expect(stats.projectCount).toBe(PROJECTS.length);
    expect(stats.projectCount).toBe(13);
    expect(stats.blockCount).toBe(37);
    expect(stats.capacityMw).toBe(37965);
    expect(stats.countryCount).toBe(9);
    expect(stats.operatingCount).toBe(5);
    expect(stats.constructionCount).toBe(6);
    expect(stats.preparationCount).toBe(2);
    expect(stats.averageConstructionProgress).toBe(68);
  });

  it('возвращает нули для пустого списка', () => {
    const stats = getPortfolioStats([]);

    expect(stats.projectCount).toBe(0);
    expect(stats.averageConstructionProgress).toBe(0);
  });
});

describe('getAverageProgress', () => {
  it('возвращает среднее, округлённое до целого', () => {
    expect(getAverageProgress([
      makeProject({ progress: 100 }),
      makeProject({ progress: 1 }),
    ])).toBe(51);
  });

  it('возвращает ноль для пустого списка', () => {
    expect(getAverageProgress([])).toBe(0);
  });
});

describe('getStatusBreakdown', () => {
  it('распределяет мощность по статусам и суммирует доли до 100%', () => {
    const items = getStatusBreakdown();

    expect(items).toHaveLength(3);
    expect(items.reduce((sum, item) => sum + item.capacityMw, 0)).toBe(37965);
    expect(items.reduce((sum, item) => sum + item.projectCount, 0)).toBe(13);
    expect(items.map((item) => item.status)).toEqual(['operating', 'construction', 'preparation']);
  });

  it('возвращает нулевые доли для пустого списка', () => {
    const items = getStatusBreakdown([]);

    expect(items).toHaveLength(3);
    expect(items.every((item) => item.sharePercent === 0)).toBe(true);
  });
});

describe('getCountryBreakdown', () => {
  it('сортирует страны по мощности и нормирует ширину полос', () => {
    const items = getCountryBreakdown();

    expect(items).toHaveLength(9);
    expect(items[0]?.country).toBe('Россия');
    expect(items[0]?.capacityMw).toBe(6765);
    expect(items[0]?.barWidthPercent).toBe(100);
    expect(items[1]?.country).toBe('Китай');
    expect(items[1]?.barWidthPercent).toBe(95);
  });

  it('объединяет несколько проектов одной страны', () => {
    const items = getCountryBreakdown([
      makeProject({ country: 'Россия', capacityMw: 100 }),
      makeProject({ country: 'Россия', capacityMw: 300 }),
    ]);

    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      country: 'Россия',
      capacityMw: 400,
      projectCount: 2,
      barWidthPercent: 100,
    });
  });

  it('возвращает пустой список и нулевые полосы при отсутствии мощности', () => {
    expect(getCountryBreakdown([])).toEqual([]);

    const items = getCountryBreakdown([makeProject({ capacityMw: 0 })]);

    expect(items).toHaveLength(1);
    expect(items[0]?.barWidthPercent).toBe(0);
  });
});

describe('getProjectById', () => {
  it('находит проект по идентификатору и возвращает undefined для неизвестного', () => {
    expect(getProjectById('akkuyu')?.name).toBe('АЭС «Аккую»');
    expect(getProjectById('unknown')).toBeUndefined();
  });
});

describe('getProjectStages', () => {
  it('помечает пройденные этапы и один текущий', () => {
    const stages = getProjectStages(86);

    expect(stages.map((stage) => stage.state)).toEqual(['done', 'done', 'done', 'current']);
  });

  it('для действующей станции все этапы завершены', () => {
    const stages = getProjectStages(100);

    expect(stages.every((stage) => stage.state === 'done')).toBe(true);
  });

  it('помечает только первый этап текущим при нулевом прогрессе', () => {
    const stages = getProjectStages(0);

    expect(stages.map((stage) => stage.state)).toEqual(['current', 'upcoming', 'upcoming', 'upcoming']);
    expect(stages.map((stage) => stage.id)).toEqual(['site', 'civil', 'equipment', 'launch']);
    expect(stages[0]?.title).toBe('Проектирование и подготовка площадки');
  });

  it('завершает этапы на границе порога', () => {
    const stages = getProjectStages(10);

    expect(stages.map((stage) => stage.state)).toEqual(['done', 'current', 'upcoming', 'upcoming']);
  });
});

describe('getAtomStationPoint', () => {
  it('ставит станцию на орбиту своего статуса и не выводит за границы схемы', () => {
    for (const project of PROJECTS) {
      const point = getAtomStationPoint(project);

      expect(point.x).toBeGreaterThan(40);
      expect(point.x).toBeLessThan(960);
      expect(point.y).toBeGreaterThan(40);
      expect(point.y).toBeLessThan(680);
      expect(['top', 'bottom', 'left', 'right']).toContain(point.labelPosition);
    }
  });

  it('выбирает позицию подписи по направлению орбиты', () => {
    expect(getAtomStationPoint(makeProject({ atomAngle: 0 })).labelPosition).toBe('right');
    expect(getAtomStationPoint(makeProject({ atomAngle: 180 })).labelPosition).toBe('left');
    expect(getAtomStationPoint(makeProject({ atomAngle: -90 })).labelPosition).toBe('top');
    expect(getAtomStationPoint(makeProject({ atomAngle: 90 })).labelPosition).toBe('bottom');
  });
});

describe('formatProjectsCount', () => {
  it('склоняет слово «проект» по числу', () => {
    expect(formatProjectsCount(1)).toBe('1\u00A0проект');
    expect(formatProjectsCount(2)).toBe('2\u00A0проекта');
    expect(formatProjectsCount(5)).toBe('5\u00A0проектов');
    expect(formatProjectsCount(13)).toBe('13\u00A0проектов');
    expect(formatProjectsCount(21)).toBe('21\u00A0проект');
    expect(formatProjectsCount(12)).toBe('12\u00A0проектов');
    expect(formatProjectsCount(22)).toBe('22\u00A0проекта');
  });
});

describe('formatBlocksCount', () => {
  it('склоняет слово «энергоблок» по числу', () => {
    expect(formatBlocksCount(1)).toBe('1\u00A0энергоблок');
    expect(formatBlocksCount(2)).toBe('2\u00A0энергоблока');
    expect(formatBlocksCount(4)).toBe('4\u00A0энергоблока');
    expect(formatBlocksCount(6)).toBe('6\u00A0энергоблоков');
    expect(formatBlocksCount(11)).toBe('11\u00A0энергоблоков');
    expect(formatBlocksCount(12)).toBe('12\u00A0энергоблоков');
    expect(formatBlocksCount(22)).toBe('22\u00A0энергоблока');
  });
});
