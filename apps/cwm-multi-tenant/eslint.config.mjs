import react from '@roar/eslint-config/react.mjs'
import parser from '@typescript-eslint/parser'

export default [
  ...react,
  {
    ignores: ['**/playwright-report'],
  },
  {
    languageOptions: {
      parser,
    },
  },
]
