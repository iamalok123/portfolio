'use client'
import { useEffect, useState } from 'react'
import { formatNumber } from '@/lib/format'

/** Counts one read per visit. Shows nothing until, and unless, a number arrives. */
export function Views({ slug }: { slug: string }) {
  const [views, setViews] = useState(0)
  useEffect(() => {
    const key = `read:${slug}`
    let seen = false
    try { seen = Boolean(sessionStorage.getItem(key)); sessionStorage.setItem(key, '1') } catch { /* private mode */ }
    fetch(`/api/views/${slug}`, { method: seen ? 'GET' : 'POST' }).then((r) => r.json()).then((d: { views?: number }) => setViews(d.views ?? 0)).catch(() => {})
  }, [slug])
  return views > 1 ? <>, {formatNumber(views)} reads</> : null
}
