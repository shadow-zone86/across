import { fileURLToPath } from 'node:url';
import { createConfigForNuxt } from '@nuxt/eslint-config/flat';
import cspell from '@cspell/eslint-plugin';
import stylistic from '@stylistic/eslint-plugin';
import unusedImports from 'eslint-plugin-unused-imports';

const cspellConfigPath = fileURLToPath(new URL('./cspell.json', import.meta.url));

const testIgnores = ['**/*.test.ts'];

const layerFiles = (layer) => `src/${layer}/**/*.{ts,vue}`;

const publicApiMessage =
  'Только public API среза: @/<layer>/<slice>. Не импортируй ui/model/config/lib/api напрямую.';

const ownSliceMessage =
  'Внутри своего среза импорт относительный. Алиас @/<layer>/<self> — это глубокий импорт.';

const sliceDeepImports = [
  '@/entities/*/**',
  '@/features/*/**',
  '@/widgets/*/**',
  '@/pages/*/**',
];

const kitDeepImports = ['@/shared/ui/*/**'];

const upperLayers = [
  '@/app.vue',
  '@/app/**',
  '@/pages/**',
  '@/widgets/**',
  '@/features/**',
  '@/entities/**',
];

const deepSliceImports = [...sliceDeepImports, ...kitDeepImports];

const publicApiPattern = (group) => ({
  group: Array.isArray(group) ? group : [group],
  message: publicApiMessage,
});

const publicApiPatterns = (groups) => groups.map(publicApiPattern);

const boundaryConfig = (layer, patterns) => ({
  files: [layerFiles(layer)],
  ignores: testIgnores,
  rules: {
    'no-restricted-imports': ['error', { patterns }],
  },
});

const appWithoutStores = [
  '@/app.vue',
  '@/app/config/**',
  '@/app/layouts/**',
  '@/app/lib/**',
  '@/app/styles/**',
];

const testTitleRussianMessage =
  'Название теста — по-русски: `it`/`test` описывает поведение. Латиница допустима только внутри русской фразы.';

const testTitleRussianSelectors = [
  {
    selector:
      'CallExpression[callee.name=/^(it|test)$/] > Literal[raw=/^["\']/][value=/^[^А-Яа-яЁё]*[A-Za-z][^А-Яа-яЁё]*$/]',
    message: testTitleRussianMessage,
  },
  {
    selector:
      'CallExpression[callee.type="CallExpression"][callee.callee.property.name="each"][callee.callee.object.name=/^(it|test)$/] > Literal[raw=/^["\']/][value=/^[^А-Яа-яЁё]*[A-Za-z][^А-Яа-яЁё]*$/]',
    message: testTitleRussianMessage,
  },
];

const nestedIndexIgnores = [
  'src/entities/*/index.ts',
  'src/features/*/index.ts',
  'src/widgets/*/index.ts',
  'src/pages/*/index.ts',
  'src/shared/ui/*/index.ts',
];

const unusedImportsConfig = {
  files: ['**/*.{js,mjs,cjs,ts,vue}'],
  plugins: { 'unused-imports': unusedImports },
  rules: {
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': 'off',
    'unused-imports/no-unused-imports': 'error',
    'unused-imports/no-unused-vars': [
      'warn',
      {
        vars: 'all',
        varsIgnorePattern: '^_',
        args: 'after-used',
        argsIgnorePattern: '^_',
        ignoreRestSiblings: true,
      },
    ],
  },
};

const timerMessage =
  'Таймеры — через createTimeout из @/shared/lib/dom/timers.';

const timersConfig = {
  files: ['**/*.{js,mjs,cjs,ts,vue}'],
  ignores: [...testIgnores, 'src/shared/lib/dom/timers.ts'],
  rules: {
    'no-restricted-globals': [
      'error',
      { name: 'setTimeout', message: timerMessage },
      { name: 'clearTimeout', message: timerMessage },
      { name: 'setInterval', message: timerMessage },
      { name: 'clearInterval', message: timerMessage },
    ],
    'no-restricted-properties': [
      'error',
      { object: 'window', property: 'setTimeout', message: timerMessage },
      { object: 'window', property: 'clearTimeout', message: timerMessage },
      { object: 'window', property: 'setInterval', message: timerMessage },
      { object: 'window', property: 'clearInterval', message: timerMessage },
      { object: 'globalThis', property: 'setTimeout', message: timerMessage },
      { object: 'globalThis', property: 'clearTimeout', message: timerMessage },
      { object: 'globalThis', property: 'setInterval', message: timerMessage },
      { object: 'globalThis', property: 'clearInterval', message: timerMessage },
    ],
  },
};

export default createConfigForNuxt({
  features: {
    stylistic: false,
    tooling: false,
    import: { package: 'eslint-plugin-import-lite' },
  },
  dirs: {
    src: ['src'],
    pages: ['src/pages'],
    layouts: ['src/app/layouts'],
  },
})
  .append(
    {
      files: ['**/*.{ts,vue}'],
      plugins: { '@stylistic': stylistic },
      rules: {
        '@stylistic/semi': ['error', 'always'],
      },
    },
    {
      files: ['**/*.{js,mjs,cjs,ts,vue}'],
      plugins: { '@cspell': cspell },
      rules: {
        '@cspell/spellchecker': [
          'error',
          { configFile: cspellConfigPath, generateSuggestions: false },
        ],
        'import/consistent-type-specifier-style': 'off',
      },
    },
    unusedImportsConfig,
    timersConfig,
    {
      files: ['**/*.vue'],
      rules: {
        'vue/html-self-closing': 'off',
      },
    },
    boundaryConfig('shared', [
      {
        group: upperLayers,
        message: 'shared не зависит от верхних слоёв — только shared и npm.',
      },
      publicApiPattern(kitDeepImports),
    ]),
    boundaryConfig('entities', [
      {
        group: upperLayers,
        message:
          'entities зависят только от shared. Соседние сущности склеивает widget или page.',
      },
      {
        group: ['@/entities/**'],
        message: ownSliceMessage,
      },
      publicApiPattern(kitDeepImports),
    ]),
    boundaryConfig('widgets', [
      {
        group: [...appWithoutStores, '@/pages/**', '@/widgets/**'],
        message:
          'widgets зависят от entities и shared. Другие widgets склеивает page.',
      },
      publicApiPattern(['@/entities/*/**']),
      publicApiPattern(kitDeepImports),
    ]),
    boundaryConfig('pages', [
      {
        group: [
          '@/app.vue',
          '@/app/config/**',
          '@/app/layouts/**',
          '@/app/lib/plugins/**',
          '@/app/lib/theme/**',
          '@/app/stores/**',
          '@/app/styles/**',
          '@/pages/**',
        ],
        message:
          'pages собирают widgets и задают SEO. Из app доступны только страничные composables (@/app/lib/composables).',
      },
      ...publicApiPatterns(deepSliceImports),
    ]),
    boundaryConfig('app', publicApiPatterns(deepSliceImports)),
    {
      files: ['src/**/*.test.ts'],
      rules: {
        'no-restricted-syntax': ['error', ...testTitleRussianSelectors],
      },
    },
    {
      files: ['src/**/index.ts'],
      ignores: nestedIndexIgnores,
      rules: {
        'no-restricted-syntax': [
          'error',
          {
            selector: 'Program',
            message:
              'Вложенный index.ts запрещён. Public API — только корневой index.ts среза и кита shared/ui.',
          },
        ],
      },
    },
    {
      files: ['src/**/*.vue'],
      rules: {
        'max-lines': [
          'error',
          { max: 430, skipBlankLines: true, skipComments: true },
        ],
      },
    },
    {
      files: ['src/**/*.ts'],
      ignores: [...testIgnores, 'src/**/index.ts'],
      rules: {
        'max-lines': [
          'error',
          { max: 210, skipBlankLines: true, skipComments: true },
        ],
      },
    },
    {
      files: ['src/entities/project/model/projects.ts'],
      rules: {
        'max-lines': 'off',
      },
    },
    {
      // Карта — единый визуальный компонент с SVG-слоями и адаптивными стилями.
      files: ['src/widgets/portfolio-map/ui/components/MapStage.vue'],
      rules: {
        'max-lines': [
          'error',
          { max: 700, skipBlankLines: true, skipComments: true },
        ],
      },
    },
  );
