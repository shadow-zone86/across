import { PROJECT_STATUS_META, PROJECT_STATUS_ORDER } from '../../config/constants';
import { PROJECTS } from '../../model/projects';
import type { Project, StatusBreakdownItem } from '../../model/interfaces';

export function getStatusBreakdown(projects: readonly Project[] = PROJECTS): StatusBreakdownItem[] {
  const totalCapacity = projects.reduce((sum, project) => sum + project.capacityMw, 0);

  return PROJECT_STATUS_ORDER.map((status) => {
    const items = projects.filter((project) => project.status === status);
    const capacityMw = items.reduce((sum, project) => sum + project.capacityMw, 0);
    const meta = PROJECT_STATUS_META[status];

    return {
      status,
      label: meta.label,
      color: meta.color,
      projectCount: items.length,
      blockCount: items.reduce((sum, project) => sum + project.blocks, 0),
      capacityMw,
      sharePercent: totalCapacity > 0 ? Math.round((capacityMw / totalCapacity) * 100) : 0,
    };
  });
}
