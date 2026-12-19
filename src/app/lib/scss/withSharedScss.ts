import { SHARED_SCSS_USE, SHARED_STYLES_DIR } from './constants';

export function withSharedScss(source: string, filename: string): string {
  return filename.startsWith(SHARED_STYLES_DIR) ? source : `${SHARED_SCSS_USE}\n${source}`;
}
