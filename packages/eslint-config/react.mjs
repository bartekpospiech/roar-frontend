import react from 'eslint-plugin-react'
import onlyWarn from 'eslint-plugin-only-warn'
import _import from 'eslint-plugin-import'
import prettier from 'eslint-plugin-prettier'
import typescriptEslint from '@typescript-eslint/eslint-plugin'
import { fixupPluginRules } from '@eslint/compat'
import globals from 'globals'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import js from '@eslint/js'
import { FlatCompat } from '@eslint/eslintrc'
import { resolve } from 'node:path'

const project = resolve(process.cwd(), 'tsconfig.json')

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
})

export default [
  {
    ignores: ['**/.*.mjs', '**/.*.js', '**/node_modules/', '**/dist/'],
  },
  ...compat.extends(
    'eslint:recommended',
    'prettier',
    'eslint-config-turbo',
    'plugin:prettier/recommended',
    'plugin:@typescript-eslint/recommended'
  ),
  {
    plugins: {
      react,
      'only-warn': onlyWarn,
      import: fixupPluginRules(_import),
      prettier,
      '@typescript-eslint': typescriptEslint,
    },

    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        React: true,
        JSX: true,
        Text: false,
      },
    },

    settings: {
      'import/resolver': {
        typescript: {
          project,
        },
      },

      react: {
        version: 'detect',
      },
    },

    rules: {
      indent: ['error', 2, { SwitchCase: 1 }],
      'linebreak-style': ['error', 'unix'],

      'import/order': [
        'error',
        {
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },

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

      quotes: [
        'error',
        'single',
        {
          avoidEscape: true,
          allowTemplateLiterals: true,
        },
      ],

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
      '@typescript-eslint/no-unused-expressions': 'off',

      'no-console': [
        'error',
        {
          allow: ['warn', 'error', 'info'],
        },
      ],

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
  },
  {
    files: ['**/*.js?(x)', '**/*.ts?(x)'],
  },
]
