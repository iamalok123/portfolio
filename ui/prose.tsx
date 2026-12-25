import rehypeShiki, { type RehypeShikiOptions } from '@shikijs/rehype'
import { Lightbulb, ListChecks, StickyNote, TriangleAlert } from 'lucide-react'
import type { ReactNode } from 'react'
import Markdown, { MarkdownAsync } from 'react-markdown'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import { CALLOUTS, LANGS, type Callout } from '@/lib/post-format'
import { A } from './a'
import { CopyCode } from './copy-code'
import { Diagram } from './diagram'
import { Caption, Figure } from './figure'
import { Zoom } from './zoom'

// How each block of a post looks. Posts only say what a block is: see WRITING.md.

const shiki: RehypeShikiOptions = {
  themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
  defaultColor: false,
  langs: LANGS.filter((l) => l !== 'text') as RehypeShikiOptions['langs'],
  fallbackLanguage: 'text',
  parseMetaString: (meta) => { const title = meta.match(/title="([^"]+)"/)?.[1]; return title ? { 'data-title': title } : {} },
}

type Node = { type: string; value?: string; lang?: string | null; meta?: string | null; children?: Node[]; data?: Record<string, unknown> }
/** Marks two blocks Markdown has no word for: ```diagram, and quotes that open with [!NOTE]. */
const remarkBlocks = () => (tree: Node) => {
  for (const node of tree.children ?? []) {
    if (node.type === 'code' && node.lang === 'diagram') {
      Object.assign(node, { type: 'paragraph', children: [], data: { hName: 'div', hProperties: { 'data-diagram': node.value, 'data-caption': node.meta } } })
    } else if (node.type === 'blockquote') {
      const first = node.children?.[0]?.children?.[0]
      const kind = first?.value?.match(/^\[!(\w+)\]\s*/)
      if (first && kind) { first.value = first.value!.slice(kind[0].length); node.data = { hProperties: { 'data-callout': kind[1] } } }
    }
  }
}

const icons: Record<Callout, ReactNode> = { NOTE: <StickyNote />, TIP: <Lightbulb />, WARNING: <TriangleAlert />, TLDR: <ListChecks /> }
const Anchor = ({ id }: { id?: string }) => (id ? <a href={`#${id}`} className="heading-link no-print" aria-hidden="true" tabIndex={-1}>#</a> : null)
const extra = (props: object, key: string) => (props as Record<string, string | undefined>)[key]

type Components = NonNullable<Parameters<typeof Markdown>[0]['components']>
const components: Components = {
  a: ({ node, href, ...props }) => (void node, <A {...props} href={href ?? ''} />),
  h2: ({ node, children, ...props }) => (void node, <h2 {...props}>{children}<Anchor id={props.id} /></h2>),
  h3: ({ node, children, ...props }) => (void node, <h3 {...props}>{children}<Anchor id={props.id} /></h3>),
  p: ({ node, children, ...props }) => {
    const only = node?.children.length === 1 ? node.children[0] : undefined
    if (only?.type !== 'element' || only.tagName !== 'img') return <p {...props}>{children}</p>
    const { src, alt, title } = only.properties
    return <Figure src={String(src)} alt={String(alt ?? '')} caption={title ? String(title) : undefined} />
  },
  div: ({ node, children, ...props }) => {
    void node
    const source = extra(props, 'data-diagram')
    if (!source) return <div {...props}>{children}</div>
    const caption = extra(props, 'data-caption')
    return <figure><Zoom label={caption ?? 'Diagram'}><Diagram source={source} /></Zoom><Caption>{caption}</Caption></figure>
  },
  blockquote: ({ node, children, ...props }) => {
    void node
    const kind = extra(props, 'data-callout') as Callout | undefined
    if (!kind || !(kind in CALLOUTS)) return <blockquote {...props}>{children}</blockquote>
    return <aside className="callout" data-kind={kind}><p className="callout-name"><span aria-hidden="true">{icons[kind]}</span>{CALLOUTS[kind]}</p>{children}</aside>
  },
  pre: ({ node, ...props }) => {
    void node
    const title = extra(props, 'data-title')
    return <div className="code-block">{title && <p className="code-title">{title}</p>}<div className="code-panel"><pre {...props} tabIndex={0} /><CopyCode /></div></div>
  },
  table: ({ node, ...props }) => (void node, <div className="table-scroll" tabIndex={0} role="group" aria-label="Table, scrolls sideways"><table className="table" {...props} /></div>),
}

/** Markdown to HTML on the server. Code is coloured and diagrams are drawn at build time, so none of that ships to the browser. */
export const Prose = ({ children }: { children: string }) => (
  <div className="prose"><MarkdownAsync remarkPlugins={[remarkGfm, remarkBlocks]} rehypePlugins={[rehypeSlug, [rehypeShiki, shiki]]} components={components}>{children}</MarkdownAsync></div>
)
