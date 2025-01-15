export default {
  '!(*.{ts,tsx,src/contracts/**/*.yaml})': 'npx prettier --write',
  '*.{ts,tsx}': ['npx eslint --max-warnings 0', 'npx prettier --write'],
}
