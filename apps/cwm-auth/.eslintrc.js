/** @type {import("eslint").Linter.Config} */
module.exports = {
  root: true,
  extends: ['@roar/eslint-config/react.js'],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: true,
  },
  ignorePatterns: ['playwright-report'],
}
