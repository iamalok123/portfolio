import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { cache } from 'react'
import { checkPost, parsePost, type Post } from './post-format.ts'

export type { Heading, Post } from './post-format.ts'

const DIR = path.join(process.cwd(), 'content/posts')
/** Drafts show while developing, never on the live site. */
const drafts = process.env.NODE_ENV === 'development' || process.env.SHOW_DRAFTS === '1'
const hasFile = (file: string) => existsSync(path.join(process.cwd(), 'public', file))

export const getPosts = cache((): Post[] =>
  readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const raw = readFileSync(path.join(DIR, f), 'utf8')
      const slug = f.slice(0, -3)
      // Pictures are only on disk while building, which is also when a mistake should stop everything.
      if (process.env.NEXT_PHASE === 'phase-production-build' || process.env.NODE_ENV === 'development') {
        const wrong = checkPost(slug, raw, hasFile)
        if (wrong.length) throw new Error(`Fix this post (see WRITING.md):\n${wrong.join('\n')}`)
      }
      return parsePost(slug, raw)
    })
    .filter((p) => drafts || !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date)),
)
export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug)

/** Every part of the series a post is in, in order. Two posts can't be the same part. */
export const seriesOf = (post: Post): Post[] => {
  if (!post.series) return []
  const { name } = post.series
  const parts = getPosts().filter((p) => p.series?.name === name).sort((a, b) => a.series!.part - b.series!.part)
  if (new Set(parts.map((p) => p.series!.part)).size !== parts.length) throw new Error(`Two posts are the same part of "${name}"`)
  return parts
}

/** Posts that share the most tags, newest first when tied. */
export const related = (post: Post, count = 2) =>
  getPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, shared: p.tags.filter((t) => post.tags.includes(t)).length }))
    .sort((a, b) => b.shared - a.shared)
    .slice(0, count)
    .map(({ p }) => p)
