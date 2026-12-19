import { fileURLToPath } from 'node:url';

// =============================================================================
// Shared styles
// =============================================================================

export const SHARED_STYLES_DIR = fileURLToPath(new URL('../../styles/', import.meta.url));

export const SHARED_SCSS_USE = [
  '@use "@/app/styles/variables" as *;',
  '@use "@/app/styles/palette" as *;',
  '@use "@/app/styles/mixins/flex" as *;',
  '@use "@/app/styles/mixins/spacing" as *;',
  '@use "@/app/styles/mixins/media" as *;',
  '@use "@/app/styles/mixins/transition" as *;',
  '@use "@/app/styles/mixins/positioning" as *;',
  '@use "@/app/styles/mixins/a11y" as *;',
  '@use "@/app/styles/mixins/interactive" as *;',
  '@use "@/app/styles/mixins/cards" as *;',
  '@use "@/app/styles/mixins/heading" as *;',
  '@use "@/app/styles/mixins/link" as *;',
].join('\n');
