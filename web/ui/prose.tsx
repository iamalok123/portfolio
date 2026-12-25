import rehypeShiki, { type RehypeShikiOptions } from '@shikijs/rehype'
import Markdown, { MarkdownAsync } from 'react-markdown'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import { CopyCode } from './copy-code'

const shiki: RehypeShikiOptions = {
  themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
  defaultColor: false,
  langs: ['ts', 'tsx', 'cpp', 'bash', 'python', 'css', 'markdown'],
  fallbackLanguage: 'text',
}
type Components = NonNullable<Parameters<typeof Markdown>[0]['components']>
const components: Components = {
  pre: ({ node, ...props }) => (void node, <div className="code-block"><pre {...props} tabIndex={0} /><CopyCode /></div>),
  table: ({ node, ...props }) => (void node, <div className="table-scroll" tabIndex={0} role="group" aria-label="Table, scrolls sideways"><table className="table" {...props} /></div>),
}

/** Markdown to HTML on the server. Code is coloured at build time, so none of this ships to the browser. */
export const Prose = ({ children }: { children: string }) => (
  <div className="prose"><MarkdownAsync remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug, [rehypeShiki, shiki]]} components={components}>{children}</MarkdownAsync></div>
)
