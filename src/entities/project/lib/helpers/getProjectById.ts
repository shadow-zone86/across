import { PROJECTS } from '../../model/projects';
import type { Project } from '../../model/interfaces';

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((project) => project.id === id);
}
