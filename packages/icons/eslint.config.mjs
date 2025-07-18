import library from '@roar/eslint-config/library.mjs'
import parser from '@typescript-eslint/parser'

export default [
  ...library,
  {
    languageOptions: {
      parser,
    },
  },
]
