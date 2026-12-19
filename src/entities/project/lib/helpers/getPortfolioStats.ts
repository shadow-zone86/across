import { PROJECTS } from '../../model/projects';
import type { PortfolioStats, Project } from '../../model/interfaces';
import { getAverageProgress } from './getAverageProgress';

export function getPortfolioStats(projects: readonly Project[] = PROJECTS): PortfolioStats {
  const totalCapacity = projects.reduce((sum, project) => sum + project.capacityMw, 0);
  const totalBlocks = projects.reduce((sum, project) => sum + project.blocks, 0);
  const countries = new Set(projects.map((project) => project.country));
  const construction = projects.filter((project) => project.status === 'construction');

  return {
    projectCount: projects.length,
    blockCount: totalBlocks,
    capacityMw: totalCapacity,
    countryCount: countries.size,
    operatingCount: projects.filter((project) => project.status === 'operating').length,
    constructionCount: construction.length,
    preparationCount: projects.filter((project) => project.status === 'preparation').length,
    averageConstructionProgress: getAverageProgress(construction),
  };
}
