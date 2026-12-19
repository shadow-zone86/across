// =============================================================================
// Icons
// =============================================================================

export const ICON_NAMES = [
  'arrow-right',
  'arrow-up',
  'arrow-up-right',
  'arrow-down',
  'arrow-left',
  'play',
  'close',
  'menu',
  'map',
  'atom',
  'globe',
  'layers',
  'pin',
  'bolt',
  'calendar',
  'check',
  'external',
  'info',
  'sparkles',
  'cube',
  'target',
  'trend-up',
  'clock',
  'chevron-down',
] as const;

// =============================================================================
// Map modes
// =============================================================================

export const MAP_MODE_VALUES = ['atom', 'metro'] as const;
export const MAP_MODE_LABELS: Record<(typeof MAP_MODE_VALUES)[number], string> = {
  atom: 'Атом',
  metro: 'Метро',
};
