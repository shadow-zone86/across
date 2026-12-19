import { describe, expect, it } from 'vitest';
import { SHARED_SCSS_USE, SHARED_STYLES_DIR } from './constants';
import { withSharedScss } from './withSharedScss';

describe('withSharedScss', () => {
  it('не добавляет общие @use файлам из каталога общих стилей', () => {
    const source = '.app-layout { min-height: 100vh; }';
    const filename = `${SHARED_STYLES_DIR}base.scss`;

    expect(withSharedScss(source, filename)).toBe(source);
  });

  it('добавляет общие @use перед исходным кодом SFC', () => {
    const source = '<style scoped lang="scss">\n.home-hero { position: relative; }\n</style>';
    const filename = '/project/src/widgets/home-hero/ui/HomeHero.vue';

    const result = withSharedScss(source, filename);

    expect(result).toBe(`${SHARED_SCSS_USE}\n${source}`);
    expect(result.startsWith(`${SHARED_SCSS_USE}\n`)).toBe(true);
    expect(result.endsWith(source)).toBe(true);
  });

  it('подключает каждый общий модуль ровно один раз', () => {
    const result = withSharedScss('.x { color: red; }', '/project/src/pages/index.vue');

    for (const line of SHARED_SCSS_USE.split('\n')) {
      expect(result.split(line)).toHaveLength(2);
    }
  });

  it('различает каталог стилей и путь с похожим префиксом', () => {
    const source = '.x { color: red; }';
    const filename = `${SHARED_STYLES_DIR.replace(/\/$/, '-extra/')}base.scss`;

    expect(withSharedScss(source, filename)).toBe(`${SHARED_SCSS_USE}\n${source}`);
  });

  it('корректно обрабатывает пустой исходный код вне каталога стилей', () => {
    expect(withSharedScss('', '/project/src/app.vue')).toBe(`${SHARED_SCSS_USE}\n`);
  });
});
