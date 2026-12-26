'use client'
import { useSyncExternalStore } from 'react'
import { calm } from './client'

// One switch for everything that plays by itself, shared by the whole page.
// It counts its presses, so an odd number means paused.
let presses = 0
const listeners = new Set<() => void>()
const listen = (tell: () => void) => {
  const setting = matchMedia('(prefers-reduced-motion: reduce)')
  listeners.add(tell)
  setting.addEventListener('change', tell)
  return () => { listeners.delete(tell); setting.removeEventListener('change', tell) }
}
export const togglePaused = () => { presses++; listeners.forEach((tell) => tell()) }
export const usePresses = () => useSyncExternalStore(listen, () => presses, () => 0)
export const usePaused = () => usePresses() % 2 === 1
/** True for people who asked their device for less motion. */
export const useCalm = () => useSyncExternalStore(listen, calm, () => false)
