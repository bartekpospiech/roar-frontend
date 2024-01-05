/** @type {import("eslint").Linter.Config} */

module.exports = {
  root: true,
  extends: ['@roar/eslint-config/react.js', 'plugin:storybook/recommended'],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: true,
  },
}
