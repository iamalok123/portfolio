'use client'
import { Check, Link2, Share2 } from 'lucide-react'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { Peek } from '@/ui/peek'
import { PostRow, type PostItem } from '@/ui/post-row'

/** All posts are in the HTML; the filter only hides rows. */
export function PostList({ posts, covers }: { posts: PostItem[]; covers: Record<string, ReactNode> }) {
  const [tag, setTag] = useState('')
  const tags = useMemo(() => {
    const count = new Map<string, number>()
    posts.forEach((p) => p.tags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)))
    return [...count].sort((a, b) => b[1] - a[1])
  }, [posts])
  useEffect(() => {
    const read = () => { const t = new URLSearchParams(location.search).get('tag') ?? ''; setTag(tags.some(([n]) => n === t) ? t : '') }
    read()
    addEventListener('popstate', read)
    return () => removeEventListener('popstate', read)
  }, [tags])
  const pick = (t: string) => { setTag(t); history.replaceState(null, '', t ? `?tag=${encodeURIComponent(t)}` : location.pathname) }
  const shown = tag ? posts.filter((p) => p.tags.includes(tag)) : posts
  // The biggest topics. The rest are reachable from the tags at the end of a post.
  const visible = tags.filter(([t], i) => i < 7 || t === tag)
  return (
    <>
      <div role="group" aria-label="Filter by topic" className="mb-6 flex flex-wrap gap-2">
        {[['', posts.length] as const, ...visible].map(([t, n]) => (
          <button key={t} type="button" aria-pressed={t === tag} onClick={() => pick(t)} className={`chip ${t === tag ? 'chip-on' : ''}`}>{t || 'All'}<span className="chip-count nums">{n}</span></button>
        ))}
      </div>
      <Peek items={covers}><ul className="step-back ruled ruled-rows">{shown.map((p) => <PostRow key={p.slug} post={p} />)}</ul></Peek>
      <p role="status" className="sr-only">{shown.length} posts</p>
    </>
  )
}

/** The phone's share sheet where there is one, a copied link everywhere else. */
export function Share({ title }: { title: string }) {
  const [state, setState] = useState<'' | 'copied' | 'failed'>('')
  const share = async () => {
    const url = location.href.split('#')[0]!
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title, url }) } catch { /* closed without sharing */ } return }
    try { await navigator.clipboard.writeText(url); setState('copied') } catch { setState('failed') }
    setTimeout(() => setState(''), 2200)
  }
  return (
    <button type="button" onClick={share} className="chip">
      {state === 'copied' ? <Check size={15} aria-hidden="true" /> : state === 'failed' ? <Link2 size={15} aria-hidden="true" /> : <Share2 size={15} aria-hidden="true" />}
      <span aria-live="polite">{state === 'copied' ? 'Link copied' : state === 'failed' ? 'Couldn’t copy' : 'Share'}</span>
    </button>
  )
}
