'use client'
import { useLayoutEffect, useRef } from 'react'
import { calm } from './client'

/** Rows marked data-row slide to their new places when a list changes order, instead of jumping. */
export function useFlip<T extends HTMLElement>(order: string) {
  const list = useRef<T>(null)
  const was = useRef(new Map<string, number>())
  useLayoutEffect(() => {
    const now = new Map<string, number>()
    list.current?.querySelectorAll<HTMLElement>('[data-row]').forEach((row) => {
      const id = row.dataset.row!
      const top = row.offsetTop
      const before = was.current.get(id)
      now.set(id, top)
      if (before !== undefined && before !== top && !calm()) row.animate([{ transform: `translateY(${before - top}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' })
    })
    was.current = now
  }, [order])
  return list
}
