import { PROJECT_STAGE_TITLES } from '../../config/constants';
import type { ProjectStage } from '../../model/interfaces';
import type { ProjectStageState } from '../../model/types';

export function getProjectStages(progress: number): ProjectStage[] {
  let currentAssigned = false;

  return PROJECT_STAGE_TITLES.map((stage) => {
    let state: ProjectStageState = 'upcoming';

    if (progress >= 100) {
      state = 'done';
    } else if (progress >= stage.threshold) {
      state = 'done';
    } else if (!currentAssigned) {
      state = 'current';
      currentAssigned = true;
    }

    return {
      id: stage.id,
      title: stage.title,
      state,
    };
  });
}
