const { resolve } = require('node:path')

const project = resolve(process.cwd(), 'tsconfig.json')

/** @type {import("eslint").Linter.Config} */
module.exports = {
  extends: [
    'eslint:recommended',
    'prettier',
    'eslint-config-turbo',
    'plugin:prettier/recommended',
    'plugin:@typescript-eslint/recommended',
  ],
  plugins: ['react', 'only-warn', 'import', 'prettier', '@typescript-eslint'],
  globals: {
    React: true,
    JSX: true,
    Text: false,
  },
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  settings: {
    'import/resolver': {
      typescript: {
        project,
      },
    },
    "react": {
      "version": "detect",
    },
  },
  ignorePatterns: [
    // Ignore dotfiles
    '.*.js',
    'node_modules/',
    'dist/',
  ],
  overrides: [
    // Force ESLint to detect .tsx files
    { files: ['*.js?(x)', '*.ts?(x)'] },
  ],
  rules: {
    indent: ['error', 2],
    'linebreak-style': ['error', 'unix'],
    'import/order': [
      'error',
      {
        alphabetize: { order: 'asc', caseInsensitive: true },
        groups: ['builtin', 'external', 'type', 'internal', 'object', 'parent', 'sibling', 'index'],
        'newlines-between': 'always',
      },
    ],
    'sort-imports': [
      'error',
      {
        ignoreDeclarationSort: true,
        ignoreCase: true,
      },
    ],
    quotes: ['error', 'single', { avoidEscape: true, allowTemplateLiterals: true }],
    semi: ['error', 'never'],
    'react/function-component-definition': [
      2,
      {
        namedComponents: 'arrow-function',
        unnamedComponents: 'arrow-function',
      },
    ],
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-var-requires': 'error',
    '@typescript-eslint/prefer-as-const': 'error',
    'no-redeclare': 'off',
    'no-unused-vars': 'off',
    'no-console': ['error', { allow: ['warn', 'error', 'info'] }],
    'no-debugger': 'warn',
    'no-lonely-if': 'error',
    'object-curly-spacing': ['error', 'always'],
    'block-spacing': 'error',
    'react-hooks/exhaustive-deps': 'off',
    curly: 'error',
    eqeqeq: 'error',
    'turbo/no-undeclared-env-vars': [
      'error',
      {
        allowList: ['[A-Z]_APP_URL', 'NODE_ENV', 'CI'],
      },
    ],
  },
}
