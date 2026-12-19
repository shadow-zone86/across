import {
  ATOM_CENTER,
  ATOM_LABEL_OFFSET_RATIO,
  ATOM_ORBITS,
} from '../../config/constants';
import type { MapPoint, Project } from '../../model/interfaces';
import type { StationLabelPosition } from '../../model/types';

export function getAtomStationPoint(project: Project): MapPoint {
  const orbit = ATOM_ORBITS[project.status];
  const radians = (project.atomAngle * Math.PI) / 180;
  const x = ATOM_CENTER.x + orbit.rx * Math.cos(radians);
  const y = ATOM_CENTER.y + orbit.ry * Math.sin(radians);
  const dx = x - ATOM_CENTER.x;
  const threshold = ATOM_CENTER.x * ATOM_LABEL_OFFSET_RATIO;

  let labelPosition: StationLabelPosition = 'top';

  if (dx > threshold) {
    labelPosition = 'right';
  } else if (dx < -threshold) {
    labelPosition = 'left';
  } else if (y > ATOM_CENTER.y) {
    labelPosition = 'bottom';
  }

  return { x, y, labelPosition };
}
