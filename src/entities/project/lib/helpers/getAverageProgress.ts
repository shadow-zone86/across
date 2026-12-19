import type { Project } from '../../model/interfaces';

export function getAverageProgress(projects: readonly Project[]): number {
  if (projects.length === 0) {
    return 0;
  }

  const total = projects.reduce((sum, project) => sum + project.progress, 0);

  return Math.round(total / projects.length);
}
