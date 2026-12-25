import next from 'eslint-config-next/core-web-vitals'
import ts from 'eslint-config-next/typescript'

// Each folder in modules/ is a self-contained section of the site. Modules may
// use ui/, lib/ and content/, never each other. Pages in app/ put them together.
const config = [
  { ignores: ['.next/**', 'node_modules/**', 'next-env.d.ts', 'docs/**', '.*/**'] },
  ...next,
  ...ts,
  {
    files: ['modules/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [{ group: ['@/modules/*', '@/app/*', '../*'], message: 'Modules stay independent: share code through ui/ or lib/.' }] }],
    },
  },
]
export default config
