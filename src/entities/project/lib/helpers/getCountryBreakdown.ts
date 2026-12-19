import { PROJECTS } from '../../model/projects';
import type { CountryBreakdownItem, Project } from '../../model/interfaces';

export function getCountryBreakdown(projects: readonly Project[] = PROJECTS): CountryBreakdownItem[] {
  const grouped = new Map<string, CountryBreakdownItem>();

  for (const project of projects) {
    const existing = grouped.get(project.country);

    if (existing) {
      existing.capacityMw += project.capacityMw;
      existing.projectCount += 1;
      continue;
    }

    grouped.set(project.country, {
      country: project.country,
      countryCode: project.countryCode,
      capacityMw: project.capacityMw,
      projectCount: 1,
      barWidthPercent: 0,
    });
  }

  const items = [...grouped.values()].sort((a, b) => b.capacityMw - a.capacityMw);
  const maxCapacity = items[0]?.capacityMw ?? 0;

  return items.map((item) => ({
    ...item,
    barWidthPercent: maxCapacity > 0 ? Math.round((item.capacityMw / maxCapacity) * 100) : 0,
  }));
}
