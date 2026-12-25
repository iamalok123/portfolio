// Small browser helpers shared by the dock and search.
export const openSearch = () => window.dispatchEvent(new Event('search:open'))
/** For files rather than pages, so the browser handles the download. */
export const openFile = (href: string) => window.open(href, '_self')
export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Runs something once, when an element is on screen or about to be. Returns a way to stop waiting. */
export function whenNear(el: Element | null, run: () => void) {
  if (!el) return () => {}
  const watch = new IntersectionObserver((seen) => { if (seen.some((e) => e.isIntersecting)) { watch.disconnect(); run() } }, { rootMargin: '300px' })
  watch.observe(el)
  return () => watch.disconnect()
}

export function toggleTheme(from?: { x: number; y: number }) {
  const root = document.documentElement
  const swap = () => {
    const dark = root.classList.toggle('dark')
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch { /* private mode: the choice lasts for this page */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#000000' : '#ffffff')
  }
  if (!document.startViewTransition || calm() || !from) return swap()
  const reach = Math.hypot(Math.max(from.x, innerWidth - from.x), Math.max(from.y, innerHeight - from.y))
  const transition = document.startViewTransition(swap)
  transition.ready
    .then(() => root.animate(
      { clipPath: [`circle(0 at ${from.x}px ${from.y}px)`, `circle(${reach}px at ${from.x}px ${from.y}px)`] },
      { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)', pseudoElement: '::view-transition-new(root)' },
    ))
    .catch(() => {})
}
