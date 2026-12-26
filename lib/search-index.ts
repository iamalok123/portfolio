import { more, nav } from '@/content/nav'
import { projects, smaller } from '@/content/projects'
import { lab, pieces } from '@/content/lab'
import { shelves } from '@/content/books'
import { desk, editor, terminal } from '@/content/uses'
import { getPosts } from './posts.ts'
import type { SearchItem } from './search-match.ts'

export const buildSearchIndex = (): SearchItem[] => [
  ...[...nav, ...more].map((p) => ({ group: 'Pages' as const, title: p.label, note: 'note' in p ? p.note : undefined, href: p.href, words: p.href === '/uses' ? [p.label, ...[...desk, ...editor, ...terminal].map((t) => t.name)].join(' ') : p.label })),
  ...projects.map((p) => ({ group: 'Projects' as const, title: p.name, note: p.line, href: `/projects/${p.slug}`, words: [p.name, p.line, p.summary, ...p.tools, ...p.problem, ...p.steps.map((x) => `${x.title} ${x.body}`)].join(' ') })),
  ...smaller.map((p) => ({ group: 'Projects' as const, title: p.name, note: p.line, href: p.live ?? p.code, words: `${p.name} ${p.line} ${p.tools.join(' ')}` })),
  ...getPosts().map((p) => ({ group: 'Blog' as const, title: p.title, note: p.summary, href: `/blog/${p.slug}`, words: [p.title, p.summary, ...p.tags, ...p.headings.map((h) => h.text)].join(' ') })),
  ...lab.map((x) => ({ group: 'Lab' as const, title: x.title, note: x.text, href: `/lab#${x.id}`, words: `${x.title} ${x.text} lab demo` })),
  ...pieces.map((x) => ({ group: 'Lab' as const, title: x.title, note: x.text, href: `/lab#${x.kind}`, words: `${x.title} ${x.text} lab component ${x.seen?.label ?? ''}` })),
  ...shelves.flatMap((s) => s.books.map((b) => ({ group: 'Books' as const, title: b.title, note: b.by, href: '/books', words: `${b.title} ${b.by} ${b.why} book` }))),
]
