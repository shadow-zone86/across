// =============================================================================
// Site
// =============================================================================

export const SITE_NAME = 'Атомстрой';
export const SITE_TITLE = 'Атомстрой — инфопанель строительства Росатома';
export const SITE_DESCRIPTION =
  'Интерактивная инфопанель строительства Росатома: карта проектов, мощность, готовность энергоблоков и ключевые показатели портфеля.';
export const SITE_URL = 'https://across-plum.vercel.app';
export const SITE_LANG = 'ru';
export const SITE_LOCALE = 'ru_RU';
export const SITE_OG_LOCALE = 'ru_RU';
export const SITE_TITLE_SEPARATOR = ' — ';
export const SITE_THEME_COLOR = '#050919';
export const SITE_OG_IMAGE = '/images/og-cover.jpg';

// =============================================================================
// Brand
// =============================================================================

export const BRAND_NAME = 'Атомстрой';
export const BRAND_LEGAL = 'Демо-инфопанель строительства';
export const BRAND_EYEBROW = 'Инфопанель строительства';
export const BRAND_ROLE = 'Росатом · строительный комплекс';

// =============================================================================
// Data
// =============================================================================

const DATA_TIME_ZONE = 'Europe/Moscow';
const dataUpdatedParts = new Intl.DateTimeFormat('en-US', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: DATA_TIME_ZONE,
})
  .formatToParts(new Date())
  .reduce<Record<string, string>>((acc, part) => {
    acc[part.type] = part.value;
    return acc;
  }, {});
const dataUpdatedDate = new Date(
  Date.UTC(
    Number(dataUpdatedParts.year),
    Number(dataUpdatedParts.month) - 1,
    Number(dataUpdatedParts.day),
  ),
);

export const DATA_UPDATED_ISO =
  `${dataUpdatedParts.year}-${dataUpdatedParts.month}-${dataUpdatedParts.day}`;
export const DATA_UPDATED_LABEL = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})
  .format(dataUpdatedDate)
  .replace(/\s*г\.$/, '');

// =============================================================================
// Motion
// =============================================================================

export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
export const HOVER_QUERY = '(hover: hover)';

// =============================================================================
// External links
// =============================================================================

export const EXTERNAL_LINKS = {
  rosatom: 'https://www.rosatom.ru/',
  rosatomConstruction: 'https://www.rosatom.ru/production/construction/',
  wikimedia: 'https://commons.wikimedia.org/',
  mixkit: 'https://mixkit.co/free-stock-video/',
} as const;
