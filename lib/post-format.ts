import { z } from 'zod'
import { layout } from './diagram.ts'

// What a post may contain. WRITING.md explains it in words; this file enforces it,
// so a post never has to know how anything looks.
export const LANGS = ['ts', 'tsx', 'cpp', 'bash', 'python', 'css', 'markdown', 'json', 'sql', 'text']
export const CALLOUTS = { NOTE: 'Note', TIP: 'Tip', WARNING: 'Watch out', TLDR: 'In short' } as const
export type Callout = keyof typeof CALLOUTS

const cover = z.strictObject({
  lead: z.string().min(3).max(40),
  name: z.string().min(2).max(34),
  accent: z.string().optional(),
  pop: z.string().regex(/^#[0-9a-f]{6}$/i, 'a colour like #3D5AFE'),
  image: z.string().startsWith('/blog/').optional(),
}).refine((c) => !c.accent || c.name.includes(c.accent), 'accent must be part of name')
export type PostCover = z.infer<typeof cover>

const frontmatter = z.strictObject({
  title: z.string().min(5).max(90),
  summary: z.string().min(20).max(170),
  date: z.iso.date(),
  updated: z.iso.date().optional(),
  tags: z.array(z.string().min(2)).min(1).max(6),
  cover,
  /** Posts that belong together, read in order. */
  series: z.strictObject({ name: z.string().min(3).max(40), part: z.number().int().positive() }).optional(),
  draft: z.boolean().optional(),
})
export type Heading = { id: string; text: string; level: 2 | 3 }
export type Post = z.infer<typeof frontmatter> & { slug: string; body: string; minutes: number; headings: Heading[] }

/** Matches the ids that rehype-slug (github-slugger) gives headings. */
export const slugify = (text: string) =>
  text.toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-')
const plain = (md: string) => md.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*`]/g, '').trim()

export const IMAGE = /^!\[([^\]]*)\]\((\S+?)(?:\s+"([^"]*)")?\)$/
export const youtubeId = (src: string) => src.match(/^https:\/\/(?:www\.youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})$/)?.[1]

const split = (raw: string) => raw.replace(/\r/g, '').match(/^---\n([\s\S]+?)\n---\n([\s\S]*)$/)

export function parsePost(slug: string, raw: string): Post {
  const [, head, body] = split(raw) ?? []
  if (!head || !body) throw new Error(`${slug}.md: missing the --- block at the top`)
  const meta = frontmatter.parse(JSON.parse(head))
  const prose = body.replace(/```[\s\S]*?```/g, '')
  const headings = [...prose.matchAll(/^(##|###) (.+)$/gm)].map(([, marks, t]) => ({ id: slugify(plain(t!)), text: plain(t!), level: marks!.length as 2 | 3 }))
  return { ...meta, slug, body, headings, minutes: Math.max(1, Math.round(prose.split(/\s+/).length / 220)) }
}

/** Everything wrong with a post, each with its line and how to fix it. Empty when it is ready. */
export function checkPost(slug: string, raw: string, hasFile: (publicPath: string) => boolean): string[] {
  const out: string[] = []
  const say = (line: number, text: string) => out.push(`${slug}.md:${line}  ${text}`)
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) say(1, 'name the file in lowercase words joined by hyphens')
  const [, head, body] = split(raw) ?? []
  if (!head || !body) { say(1, 'start with a --- block holding the title, summary, date, tags and cover'); return out }
  let json: unknown
  try { json = JSON.parse(head) } catch (e) { say(2, `the top block is not valid JSON: ${(e as Error).message}`); return out }
  const meta = frontmatter.safeParse(json)
  if (!meta.success) for (const i of meta.error.issues) say(2, `${i.path.join('.') || 'top block'}: ${i.message}`)
  else if (meta.data.cover.image && !hasFile(meta.data.cover.image)) say(2, `cover.image: public${meta.data.cover.image} does not exist`)

  const lines = body.split('\n')
  const first = head.split('\n').length + 3
  const seen = new Set<string>()
  let fence: { lang: string; at: number; code: string[] } | null = null
  let level = 1
  let started = false
  lines.forEach((text, i) => {
    const at = first + i
    const mark = text.match(/^\s*```(\S*)/)
    if (fence) {
      if (!mark) { fence.code.push(text); return }
      if (fence.lang === 'diagram') { try { layout(fence.code.join('\n')) } catch (e) { say(fence.at, `diagram: ${(e as Error).message}`) } }
      fence = null
      return
    }
    if (mark) {
      const lang = mark[1]!
      if (lang !== 'diagram' && !LANGS.includes(lang)) say(at, `name the code's language after the backticks: ${LANGS.join(', ')} or diagram`)
      if (lang === 'diagram' && !/```diagram \S/.test(text)) say(at, 'give the diagram a caption on the same line: ```diagram What it shows')
      fence = { lang, at, code: [] }
      return
    }
    const heading = text.match(/^(#+) +(.+)$/)
    if (heading) {
      const n = heading[1]!.length
      const id = slugify(plain(heading[2]!))
      if (n === 1) say(at, 'the title is already the page heading: start sections with ##')
      else if (n > 3) say(at, 'only ## and ### headings')
      else if (n === 3 && level === 1) say(at, 'a ### needs a ## above it')
      if (!started) say(at, 'open with a paragraph before the first heading')
      if (seen.has(id)) say(at, `"${heading[2]}" is used twice: headings need different words`)
      seen.add(id)
      level = n
    }
    if (text.trim() && !heading) started = true
    if (text.includes('![')) {
      const [, alt, src, caption] = text.trim().match(IMAGE) ?? []
      if (src === undefined) say(at, 'put an image alone on its line: ![what it shows](/blog/post-name/file.webp "Caption")')
      else {
        if (!alt) say(at, 'describe the image between the square brackets, for people who can’t see it')
        if (!caption) say(at, 'give the image a caption in quotes after its address')
        if (!youtubeId(src)) {
          if (!/^\/blog\/.+\.(webp|avif|png|jpg|svg|mp4)$/.test(src)) say(at, 'images are webp, avif, png, jpg, svg or mp4 files in public/blog/post-name/, or a YouTube link')
          else if (!hasFile(src)) say(at, `public${src} does not exist`)
        }
      }
    }
    const callout = text.match(/^> *\[!(\w+)\]/)
    if (callout && !(callout[1]! in CALLOUTS)) say(at, `notes are ${Object.keys(CALLOUTS).map((k) => `[!${k}]`).join(', ')}`)
    if (/<\/?[a-z][^>]*>/i.test(text.replace(/`[^`]*`/g, '').replace(/<https?:[^>]+>/g, ''))) say(at, 'no HTML: the page decides how things look')
  })
  if (fence) say((fence as { at: number }).at, 'this code block is never closed')
  return out
}
