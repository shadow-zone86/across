export const PROJECT_STATUS_VALUES = ['operating', 'construction', 'preparation'] as const;

export type ProjectStatus = (typeof PROJECT_STATUS_VALUES)[number];
export type ProjectFilter = 'all' | ProjectStatus;
export type ProjectStageState = 'done' | 'current' | 'upcoming';
export type StationLabelPosition = 'top' | 'bottom' | 'left' | 'right';
