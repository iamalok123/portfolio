import Lenis from '@studio-freight/lenis'
import { AnimatePresence } from 'framer-motion'
import { lazy, Suspense, useEffect, useState } from 'react'
import { Toaster } from 'react-hot-toast'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { BouncingDots } from './components/ui/BouncingDots'
import { CommandPalette } from './components/ui/CommandPalette'
import { ProjectCaseStudyModal } from './components/ui/ProjectCaseStudyModal'
import { LoadingScreen } from './components/ui/LoadingScreen'
import { ScrollProgressBar } from './components/ui/ScrollProgressBar'
import { STATIC_PROJECTS } from './data/projects'
import type { Project } from './types'

const Home = lazy(() => import('./pages/Home').then((module) => ({ default: module.Home })))
const AIHome = lazy(() => import('./pages/AIHome').then((module) => ({ default: module.AIHome })))
const Blog = lazy(() => import('./pages/Blog').then((module) => ({ default: module.Blog })))
const BlogPost = lazy(() =>
  import('./pages/BlogPost').then((module) => ({ default: module.BlogPost })),
)
const Projects = lazy(() =>
  import('./pages/Projects').then((module) => ({ default: module.Projects })),
)
const Resume = lazy(() =>
  import('./pages/Resume').then((module) => ({ default: module.Resume })),
)
const Contact = lazy(() =>
  import('./pages/Contact').then((module) => ({ default: module.Contact })),
)
const NotFound = lazy(() =>
  import('./pages/NotFound').then((module) => ({ default: module.NotFound })),
)

function RouteFallback() {
  return (
    <div
      className="grid min-h-[calc(100svh-5rem)] place-items-center bg-bg px-6 py-16"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="flex flex-col items-center gap-4 text-foreground">
        <BouncingDots className="w-14 py-2 text-foreground" dots={3} />
      </div>
    </div>
  )
}

function App() {
  const location = useLocation()
  const [isCommandOpen, setIsCommandOpen] = useState(false)
  const [caseStudyProject, setCaseStudyProject] = useState<Project | null>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsCommandOpen((prev) => !prev)
      }
    }

    const handleCustomOpen = () => setIsCommandOpen(true)

    const handleOpenCaseStudy = (e: Event) => {
      const customEvent = e as CustomEvent<Project | string>
      const detail = customEvent.detail
      if (!detail) return
      if (typeof detail === 'string') {
        const found = STATIC_PROJECTS.find(
          (p) => p._id === detail || p.title.toLowerCase() === detail.toLowerCase()
        )
        if (found) setCaseStudyProject(found)
      } else {
        setCaseStudyProject(detail)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('open-command-palette', handleCustomOpen)
    window.addEventListener('open-case-study', handleOpenCaseStudy)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('open-command-palette', handleCustomOpen)
      window.removeEventListener('open-case-study', handleOpenCaseStudy)
    }
  }, [])

  // Auto-open case study if specified in query string e.g. ?caseStudy=studyflow-ai
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const csId = params.get('caseStudy')
    if (csId) {
      const found = STATIC_PROJECTS.find(
        (p) => p._id === csId || p.title.toLowerCase() === csId.toLowerCase()
      )
      if (found) setCaseStudyProject(found)
    }
  }, [location.search])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    })

    // Expose Lenis on window so Navbar's scrollToSection helper can call
    // lenis.scrollTo() directly, and so pages like Resume can pause/resume it
    ;(window as Window & { lenis?: Lenis }).lenis = lenis

    let frame = 0

    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }

    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      ;(window as Window & { lenis?: Lenis }).lenis = undefined
    }
  }, [])

  return (
    <>
      {/* ── Skip-to-content (accessibility + SEO) ────────────────────────── */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-999 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-bold focus:text-bg focus:outline-none"
      >
        Skip to main content
      </a>

      {/* ── Global overlays (above everything) ───────────────────────────────── */}
      <LoadingScreen />
      <ScrollProgressBar />

      <div className="min-h-svh bg-bg text-foreground">
        <div data-swarm-ignore="">
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: 'var(--surface)',
                color: 'var(--foreground)',
                border: '1px solid var(--border)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
              },
              success: {
                iconTheme: { primary: 'var(--accent)', secondary: 'var(--bg)' },
              },
            }}
          />
        </div>
        <Navbar />
        <AnimatePresence mode="wait" initial={false}>
          <Suspense fallback={<RouteFallback />}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/ai" element={<AIHome />} />
              <Route path="/AI" element={<AIHome />} />
              <Route path="/Ai" element={<AIHome />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blogs" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/project" element={<Projects />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </AnimatePresence>
        <Footer />
        <div data-swarm-ignore="">
          <CommandPalette
            isOpen={isCommandOpen}
            onClose={() => setIsCommandOpen(false)}
          />
          <ProjectCaseStudyModal
            project={caseStudyProject}
            isOpen={Boolean(caseStudyProject)}
            onClose={() => setCaseStudyProject(null)}
          />
        </div>
      </div>
    </>
  )
}

export default App
