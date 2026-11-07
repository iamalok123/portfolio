/**
 * Swarm Cursors Loader
 *
 * Dynamically loads and controls the Joel Califa Swarm-inspired reveal cursor engine.
 * The underlying engine (/swarm-cursors.js) is served from public/ and ready for production.
 */

declare global {
  interface Window {
    SwarmCursors?: {
      start: () => void
      stop: (reveal?: boolean) => void
      toggle: () => void
      isRunning: () => boolean
      config: Record<string, unknown>
    }
    SwarmCursorsConfig?: {
      trigger?: 'button' | 'auto' | 'none'
      label?: string
      position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
      hotkey?: string
      delay?: number
      once?: string
      paths?: string
      reducedMotion?: 'skip' | 'ignore'
      tour?: boolean
    }
  }
}

let loadPromise: Promise<void> | null = null

export function loadSwarmScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve()

  if (window.SwarmCursors) {
    return Promise.resolve()
  }

  if (loadPromise) {
    return loadPromise
  }

  loadPromise = new Promise<void>((resolve, reject) => {
    // Check if script element already exists
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-swarm-script="true"]'
    )
    if (existing) {
      if (window.SwarmCursors) {
        resolve()
        return
      }
      existing.addEventListener('load', () => resolve(), { once: true })
      existing.addEventListener('error', (err) => reject(err), { once: true })
      return
    }

    // Set configuration before the script evaluates
    window.SwarmCursorsConfig = {
      trigger: 'none', // Controlled programmatically by /AI route and buttons
      label: 'Rebuild this page',
      position: 'bottom-right',
      hotkey: 'alt+shift+s',
      reducedMotion: 'ignore', // User specifically requested /AI effect
      tour: true, // Auto-tour down through all sections as it builds
    }

    const script = document.createElement('script')
    script.src = '/swarm-cursors.js'
    script.defer = true
    script.setAttribute('data-swarm-script', 'true')

    script.onload = () => {
      resolve()
    }

    script.onerror = (err) => {
      console.warn(
        '[SwarmCursors] Script could not be loaded from /swarm-cursors.js. Make sure it is placed in public/.',
        err
      )
      reject(err)
    }

    document.head.appendChild(script)
  })

  return loadPromise
}

export function startSwarm(): void {
  if (typeof window === 'undefined') return
  if (window.SwarmCursors && !window.SwarmCursors.isRunning()) {
    window.SwarmCursors.start()
  }
}

export function stopSwarm(reveal = true): void {
  if (typeof window === 'undefined') return
  if (window.SwarmCursors && window.SwarmCursors.isRunning()) {
    window.SwarmCursors.stop(reveal)
  }
}
