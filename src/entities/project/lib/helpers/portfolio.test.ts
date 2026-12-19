import { describe, expect, it } from 'vitest';
import { PROJECTS } from '../../model/projects';
import { formatBlocksCount } from '../format/formatBlocks';
import { formatProjectsCount } from '../format/formatProjects';
import { getAtomStationPoint } from './getAtomStationPoint';
import { getCountryBreakdown } from './getCountryBreakdown';
import { getPortfolioStats } from './getPortfolioStats';
import { getProjectById } from './getProjectById';
import { getProjectStages } from './getProjectStages';
import { getStatusBreakdown } from './getStatusBreakdown';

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

describe('getStatusBreakdown', () => {
  it('распределяет мощность по статусам и суммирует доли до 100%', () => {
    const items = getStatusBreakdown();

    expect(items).toHaveLength(3);
    expect(items.reduce((sum, item) => sum + item.capacityMw, 0)).toBe(37965);
    expect(items.reduce((sum, item) => sum + item.projectCount, 0)).toBe(13);
    expect(items.map((item) => item.status)).toEqual(['operating', 'construction', 'preparation']);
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
});

describe('formatProjectsCount', () => {
  it('склоняет слово «проект» по числу', () => {
    expect(formatProjectsCount(1)).toBe('1\u00A0проект');
    expect(formatProjectsCount(2)).toBe('2\u00A0проекта');
    expect(formatProjectsCount(5)).toBe('5\u00A0проектов');
    expect(formatProjectsCount(13)).toBe('13\u00A0проектов');
    expect(formatProjectsCount(21)).toBe('21\u00A0проект');
  });
});

describe('formatBlocksCount', () => {
  it('склоняет слово «энергоблок» по числу', () => {
    expect(formatBlocksCount(1)).toBe('1\u00A0энергоблок');
    expect(formatBlocksCount(2)).toBe('2\u00A0энергоблока');
    expect(formatBlocksCount(4)).toBe('4\u00A0энергоблока');
    expect(formatBlocksCount(6)).toBe('6\u00A0энергоблоков');
    expect(formatBlocksCount(11)).toBe('11\u00A0энергоблоков');
  });
});
