import type {
  ProjectStageState,
  ProjectStatus,
  StationLabelPosition,
} from './types';

export interface MetroPoint {
  x: number
  y: number
  labelPosition: StationLabelPosition
}

export interface MapPoint {
  x: number
  y: number
  labelPosition: StationLabelPosition
}

export interface Project {
  id: string
  name: string
  shortName: string
  status: ProjectStatus
  country: string
  countryCode: string
  city: string
  capacityMw: number
  blocks: number
  reactor: string
  progress: number
  startYear: number
  launchLabel: string
  description: string
  tags: string[]
  image: string
  imageAlt: string
  photoCredit: string
  atomAngle: number
  metro: MetroPoint
}

export interface ProjectStatusMeta {
  id: ProjectStatus
  label: string
  plural: string
  color: string
  description: string
}

export interface PortfolioStats {
  projectCount: number
  blockCount: number
  capacityMw: number
  countryCount: number
  operatingCount: number
  constructionCount: number
  preparationCount: number
  averageConstructionProgress: number
}

export interface StatusBreakdownItem {
  status: ProjectStatus
  label: string
  color: string
  projectCount: number
  blockCount: number
  capacityMw: number
  sharePercent: number
}

export interface CountryBreakdownItem {
  country: string
  countryCode: string
  capacityMw: number
  projectCount: number
  barWidthPercent: number
}

export interface ProjectStage {
  id: string
  title: string
  state: ProjectStageState
}
