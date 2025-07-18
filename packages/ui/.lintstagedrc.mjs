export default {
  '!(*.{ts,tsx,snap})': 'npx prettier --write',
  '*.{ts,tsx}': ['npx eslint --fix --max-warnings 0', 'npx prettier --write'],
}
