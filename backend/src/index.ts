import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { connectDB, isDBConnected } from './config/db.js'
import blogRoutes from './routes/blog.js'
import projectRoutes from './routes/project.js'
import { errorHandler } from './middleware/errorHandler.js'

const app = express()
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const assetDir = path.resolve(__dirname, '../assets')

// ─── Security ────────────────────────────────────────────────────────────────
app.use(helmet())

// ─── CORS ────────────────────────────────────────────────────────────────────
const allowedOrigins = (process.env.CLIENT_URL ?? 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim().replace(/\/$/, ''))
  .filter(Boolean)

const localhostPattern = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i

function isAllowedOrigin(origin: string): boolean {
  const normalizedOrigin = origin.replace(/\/$/, '')
  return (
    allowedOrigins.includes(normalizedOrigin) ||
    (!process.env.VERCEL && localhostPattern.test(normalizedOrigin))
  )
}

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || isAllowedOrigin(origin)) {
        callback(null, true)
      } else {
        callback(null, false) // no CORS headers, so the browser keeps the answer from that page
      }
    },
    methods: ['GET'],
  }),
)

// ─── Seeded media assets ─────────────────────────────────────────────────────
app.use(
  ['/assets', '/asset'],
  express.static(assetDir, {
    maxAge: '7d',
    immutable: true,
    setHeaders: (res) => {
      res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin')
    },
  }),
)

// ─── Health check ─────────────────────────────────────────────────────────────
app.get('/', (_req, res) => {
  res.json({
    success: true,
    service: 'Portfolio API',
    status: 'ok',
    endpoints: {
      health: '/health',
      blogs: '/api/blogs',
      projects: '/api/projects',
    },
  })
})

app.get(['/health', '/api/health'], (_req, res) => {
  res.json({ status: 'ok', database: isDBConnected() ? 'connected' : 'disconnected' })
})

app.get(['/favicon.ico', '/favicon.png'], (_req, res) => {
  res.status(204).end()
})

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/blogs', blogRoutes)
app.use('/api/projects', projectRoutes)

// This API only reads now. Messages and read counts moved to the site itself, which limits them.
// Left open here, they were a second way to the same inbox and database without those limits.
app.post(['/api/contact', '/api/blogs/:slug/view'], (_req, res) => {
  res.status(410).json({ success: false, message: 'This moved to https://www.alokhotta.site/contact' })
})

// ─── 404 Handler ─────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' })
})

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use(errorHandler)

// ─── Start ────────────────────────────────────────────────────────────────────
const PORT = Number(process.env.PORT ?? 5000)

if (!process.env.VERCEL) {
  // Start HTTP server locally. Vercel imports the Express app as a function.
  app.listen(PORT, () => {
    console.log(`🚀  Portfolio API running on http://localhost:${PORT}`)
    console.log(`📌  Environment: ${process.env.NODE_ENV ?? 'development'}`)
  })
}

// Connect to MongoDB in background — server stays up even if DB is down
connectDB().catch((err) => {
  console.error('Unhandled DB error:', err)
})

export default app
