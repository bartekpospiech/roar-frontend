import parser from '@typescript-eslint/parser'
import library from '@roar/eslint-config/library.mjs'

export default [
  ...library,
  {
    languageOptions: {
      parser,
      globals: {
        window: true,
        sessionStorage: true,
        localStorage: true,
      },
    },
  },
]
