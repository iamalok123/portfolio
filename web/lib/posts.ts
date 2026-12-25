import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { cache } from 'react'
import { z } from 'zod'

const DIR = path.join(process.cwd(), 'content/posts')

const frontmatter = z.object({
  title: z.string().min(5).max(90),
  summary: z.string().min(20).max(170),
  date: z.iso.date(),
  tags: z.array(z.string()).min(1),
})
export type Heading = { id: string; text: string }
export type Post = z.infer<typeof frontmatter> & { slug: string; body: string; minutes: number; headings: Heading[] }

/** Matches the ids that rehype-slug (github-slugger) gives headings. */
export const slugify = (text: string) =>
  text.toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-')

const plain = (md: string) => md.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*`]/g, '').trim()

export function parsePost(slug: string, raw: string): Post {
  const [, head, body] = raw.replace(/\r/g, '').match(/^---\n([\s\S]+?)\n---\n([\s\S]*)$/) ?? []
  if (!head || !body) throw new Error(`${slug}.md: missing the --- block at the top`)
  const meta = frontmatter.parse(JSON.parse(head))
  const prose = body.replace(/```[\s\S]*?```/g, '')
  const headings = [...prose.matchAll(/^## (.+)$/gm)].map(([, t]) => ({ id: slugify(plain(t ?? '')), text: plain(t ?? '') }))
  return { ...meta, slug, body, headings, minutes: Math.max(1, Math.round(prose.split(/\s+/).length / 220)) }
}

export const getPosts = cache((): Post[] =>
  readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => parsePost(f.slice(0, -3), readFileSync(path.join(DIR, f), 'utf8')))
    .sort((a, b) => b.date.localeCompare(a.date)),
)
export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug)

/** Posts that share the most tags, newest first when tied. */
export const related = (post: Post, count = 2) =>
  getPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, shared: p.tags.filter((t) => post.tags.includes(t)).length }))
    .sort((a, b) => b.shared - a.shared)
    .slice(0, count)
    .map(({ p }) => p)
