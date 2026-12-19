// =============================================================================
// Routes
// =============================================================================

export const APP_PATHS = {
  home: '/',
} as const;

// =============================================================================
// Section anchors
// =============================================================================

export interface SectionAnchor {
  id: string
  label: string
  href: string
}

export const MAIN_NAV: readonly SectionAnchor[] = [
  { id: 'overview', label: 'Обзор', href: '#overview' },
  { id: 'map', label: 'Карта строек', href: '#map' },
  { id: 'analytics', label: 'Аналитика', href: '#analytics' },
  { id: 'projects', label: 'Проекты', href: '#projects' },
  { id: 'media', label: 'Медиа', href: '#media' },
];

export const SECTION_IDS: readonly string[] = MAIN_NAV.map((item) => item.id);
