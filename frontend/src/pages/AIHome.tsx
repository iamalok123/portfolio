import { useEffect } from 'react'
import { Home } from './Home'
import { loadSwarmScript, startSwarm, stopSwarm } from '../lib/swarmLoader'

export function AIHome() {
  useEffect(() => {
    let isMounted = true
    let startTimer: ReturnType<typeof setTimeout> | null = null

    // Ensure we start at the top so the reveal snapshot begins at the Hero
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })

    const initAndStart = async () => {
      try {
        await loadSwarmScript()
        if (!isMounted) return

        // Short buffer to ensure initial DOM layout and styles are settled
        startTimer = setTimeout(() => {
          if (!isMounted) return
          startSwarm()
        }, 180)
      } catch (err) {
        console.warn('[AIHome] Swarm engine could not start:', err)
      }
    }

    initAndStart()

    return () => {
      isMounted = false
      if (startTimer) clearTimeout(startTimer)
      stopSwarm(false)
      const swarmHost = document.querySelector('swarm-rebuild')
      if (swarmHost) swarmHost.remove()
    }
  }, [])

  return <Home />
}
