export default {
  '!(*.{ts,tsx})': 'npx prettier --write',
  '*.{ts,tsx}': ['npx eslint --fix --report-unused-disable-directives --max-warnings 0', 'npx prettier --write'],
}
