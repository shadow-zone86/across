export { default as ProjectCard } from './ui/ProjectCard.vue';
export { default as ProjectStatusBadge } from './ui/components/ProjectStatusBadge.vue';
export { default as ProjectProgress } from './ui/components/ProjectProgress.vue';

export { PROJECTS } from './model/projects';
export { useProjectStore } from './model/store';

export {
  ATOM_CENTER,
  ATOM_ORBITS,
  METRO_LINES,
  METRO_LINE_BADGES,
  METRO_HEIGHT,
  METRO_WIDTH,
  PROJECT_STATUS_META,
  PROJECT_STATUS_ORDER,
} from './config/constants';

export { getProjectById } from './lib/helpers/getProjectById';
export { getPortfolioStats } from './lib/helpers/getPortfolioStats';
export { getAverageProgress } from './lib/helpers/getAverageProgress';
export { getStatusBreakdown } from './lib/helpers/getStatusBreakdown';
export { getCountryBreakdown } from './lib/helpers/getCountryBreakdown';
export { getProjectStages } from './lib/helpers/getProjectStages';
export { getAtomStationPoint } from './lib/helpers/getAtomStationPoint';
export { formatBlocksCount } from './lib/format/formatBlocks';
export { formatProjectsCount } from './lib/format/formatProjects';

export { PROJECT_STATUS_VALUES } from './model/types';
export type {
  ProjectFilter,
  ProjectStageState,
  ProjectStatus,
  StationLabelPosition,
} from './model/types';
export type {
  CountryBreakdownItem,
  MapPoint,
  MetroPoint,
  PortfolioStats,
  Project,
  ProjectStage,
  ProjectStatusMeta,
  StatusBreakdownItem,
} from './model/interfaces';
