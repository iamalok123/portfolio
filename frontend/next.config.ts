import type { NextConfig } from 'next'
import path from 'node:path'

const security = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
]

const config: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: path.resolve(import.meta.dirname) },
  // Posts are read from disk by pages that refresh daily, so ship the files with them.
  outputFileTracingIncludes: { '/**': ['./content/posts/**', './assets/fonts/**'] },
  headers: async () => [
    { source: '/(.*)', headers: security },
    { source: '/:folder(art|pets)/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] },
  ],
  // Old addresses keep working.
  redirects: async () => [
    { source: '/project', destination: '/projects', permanent: true },
    { source: '/blogs', destination: '/blog', permanent: true },
    { source: '/blogs/:slug', destination: '/blog/:slug', permanent: true },
    // Matching ignores case, so this also covers /AI and /Ai.
    { source: '/ai', destination: '/', permanent: true },
    { source: '/resume.pdf', destination: '/alok-hotta-resume.pdf', permanent: false },
    // Unpublished until it is rewritten.
    { source: '/blog/ai-cant-save-bad-engineering', destination: '/blog', permanent: false },
  ],
}

export default config
