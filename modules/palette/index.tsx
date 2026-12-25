'use client'
import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const Palette = dynamic(() => import('./palette'), { ssr: false })

/** Listens for Ctrl K. The search itself only downloads the first time it opens. */
export function PaletteHost() {
  const [opened, setOpened] = useState(0)
  useEffect(() => {
    const open = () => setOpened((n) => n + 1)
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open() }
    }
    window.addEventListener('search:open', open)
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('search:open', open); window.removeEventListener('keydown', key) }
  }, [])
  return opened > 0 ? <Palette signal={opened} /> : null
}
