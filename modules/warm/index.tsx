'use client'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Once the first page has finished and the browser is idle, fetches these pages one by one, so a click
 * only has to draw them. The bottom bar's pages and any link on screen are fetched by Next.js itself. Skipped for people who asked their browser to save data.
 */
export function Warm({ pages }: { pages: string[] }) {
  const router = useRouter()
  useEffect(() => {
    const link = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    if (link?.saveData || /2g/.test(link?.effectiveType ?? '')) return
    const left = pages.filter((href) => href !== location.pathname)
    let timer = 0
    let idle = 0
    const canIdle = typeof requestIdleCallback === 'function'
    const next = () => {
      const href = left.shift()
      if (!href) return
      router.prefetch(href)
      timer = window.setTimeout(wait, 100)
    }
    // Only in a quiet moment, so this never competes with a tap or a scroll.
    const wait = () => { if (canIdle) idle = requestIdleCallback(next); else next() }
    const start = () => { timer = window.setTimeout(wait, 1200) }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => { clearTimeout(timer); if (canIdle) cancelIdleCallback(idle); window.removeEventListener('load', start) }
  }, [router, pages])
  return null
}
