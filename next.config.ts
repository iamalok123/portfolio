import type { NextConfig } from 'next'
import path from 'node:path'

// The only places a page may load from or send to. Pages are built ahead of time, so Next.js's own
// inline scripts can't carry a one-time code and 'unsafe-inline' has to stay for scripts.
const dev = process.env.NODE_ENV === 'development'
const google = 'https://www.googletagmanager.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com'
const policy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com${dev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://image.tmdb.org ${google}`,
  "font-src 'self' data:",
  `connect-src 'self' ${google}${dev ? ' ws:' : ''}`,
  "frame-src https://www.youtube-nocookie.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

const security = [
  { key: 'Content-Security-Policy', value: policy },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
]

const config: NextConfig = {
  poweredByHeader: false,
  // Pictures are already the right size. This closes the resizing address, which anyone could use up.
  // `unoptimized` closes it when run here; Vercel only listens to the empty list.
  images: { unoptimized: true, localPatterns: [] },
  turbopack: { root: path.resolve(import.meta.dirname) },
  // Posts are read from disk by pages that refresh daily, so ship the files with them.
  outputFileTracingIncludes: { '/**': ['./content/posts/**', './assets/fonts/**'] },
  headers: async () => [
    { source: '/(.*)', headers: security },
    { source: '/:folder(art|pets|films)/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] },
  ],
  // Old addresses keep working.
  redirects: async () => [
    { source: '/project', destination: '/projects', permanent: true },
    { source: '/blogs', destination: '/blog', permanent: true },
    { source: '/blogs/:slug', destination: '/blog/:slug', permanent: true },
    // Matching ignores case, so this also covers /AI and /Ai.
    { source: '/ai', destination: '/', permanent: true },
    { source: '/resume.pdf', destination: '/alok-hotta-resume.pdf', permanent: false },
    { source: '/blog/never-let-the-model-do-the-money-math', destination: '/projects/careiq', permanent: false },
    // Unpublished until it is rewritten.
    { source: '/blog/ai-cant-save-bad-engineering', destination: '/blog', permanent: false },
  ],
}

export default config
