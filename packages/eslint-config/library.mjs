import onlyWarn from 'eslint-plugin-only-warn'
import turboConfig from 'eslint-config-turbo/flat'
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
  ...turboConfig,
  ...compat.extends('eslint:recommended', 'prettier'),
  {
    plugins: {
      'only-warn': onlyWarn,
    },

    languageOptions: {
      globals: {
        ...globals.node,
        React: true,
        JSX: true,
      },
    },

    settings: {
      'import/resolver': {
        typescript: {
          project,
        },
      },
    },

    rules: {
      'no-unused-vars': 'off',
      'turbo/no-undeclared-env-vars': [
        'error',
        {
          allowList: ['^NEXT_PUBLIC_*', '[A-Z]_APP_URL', 'NODE_ENV', 'CI'],
        },
      ],
    },
  },
  {
    files: ['**/*.js?(x)', '**/*.ts?(x)'],
  },
]
