import { existsSync } from 'node:fs';
import { basename, dirname, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { SHARED_SCSS_USE, SHARED_STYLES_DIR } from './constants';

const PROJECT_ROOT = fileURLToPath(new URL('../../../../', import.meta.url));

const EXPECTED_MODULES: readonly string[] = [
  'app/styles/variables',
  'app/styles/palette',
  'app/styles/mixins/flex',
  'app/styles/mixins/spacing',
  'app/styles/mixins/media',
  'app/styles/mixins/transition',
  'app/styles/mixins/positioning',
  'app/styles/mixins/a11y',
  'app/styles/mixins/interactive',
  'app/styles/mixins/cards',
  'app/styles/mixins/heading',
  'app/styles/mixins/link',
];

function parseModules(source: string): string[] {
  return source
    .split('\n')
    .map((line) => /^@use "@\/(.+)" as \*;$/.exec(line)?.[1] ?? '')
    .filter((modulePath) => modulePath.length > 0);
}

function scssModuleExists(modulePath: string): boolean {
  const directory = join(PROJECT_ROOT, 'src', dirname(modulePath));
  const name = basename(modulePath);

  return existsSync(join(directory, `${name}.scss`)) || existsSync(join(directory, `_${name}.scss`));
}

describe('SHARED_STYLES_DIR', () => {
  it('указывает на существующий каталог общих стилей с завершающим слэшем', () => {
    expect(SHARED_STYLES_DIR).toBe(join(PROJECT_ROOT, 'src', 'app', 'styles') + sep);
    expect(SHARED_STYLES_DIR.endsWith(sep)).toBe(true);
    expect(existsSync(SHARED_STYLES_DIR)).toBe(true);
  });
});

describe('SHARED_SCSS_USE', () => {
  it('перечисляет ожидаемые общие модули в фиксированном порядке', () => {
    expect(parseModules(SHARED_SCSS_USE)).toEqual(EXPECTED_MODULES);
    expect(SHARED_SCSS_USE.split('\n')).toHaveLength(EXPECTED_MODULES.length);
  });

  it('каждая строка оформлена как @use с алиасом as *', () => {
    for (const line of SHARED_SCSS_USE.split('\n')) {
      expect(line).toMatch(/^@use "@\/[a-z0-9/-]+" as \*;$/);
    }
  });

  it('все подключаемые SCSS-модули существуют в проекте', () => {
    for (const modulePath of parseModules(SHARED_SCSS_USE)) {
      expect(scssModuleExists(modulePath), modulePath).toBe(true);
    }
  });
});
