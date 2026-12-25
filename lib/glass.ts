/** People who ask for less transparency keep the plain look. */
export const glassWanted = () => !matchMedia('(prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)').matches

let chip: boolean | undefined
/** @glass-hq/liquid-glass draws with WebGL2, which is only quick on a graphics chip. */
export const hasGraphics = () => (chip ??= !!document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }))

/** Waits until the page is idle, so what matters can be used first. */
export function later(run: () => void) {
  if ('requestIdleCallback' in window) { const id = requestIdleCallback(run, { timeout: 1500 }); return () => cancelIdleCallback(id) }
  const id = setTimeout(run, 300)
  return () => clearTimeout(id)
}
