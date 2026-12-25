import { ArrowRight, CalendarDays } from 'lucide-react'
import Link from 'next/link'
import { formatDate } from '@/lib/format'
import type { Post } from '@/lib/posts'

export type PostItem = Pick<Post, 'slug' | 'title' | 'summary' | 'date' | 'minutes' | 'tags'>
export const Tag = ({ children }: { children: string }) => <span className="rounded-md bg-wash px-2 py-0.5 text-13 text-soft">{children}</span>

/** Title, one line, tags, date. The cover appears on hover: see ui/peek. */
export const PostRow = ({ post, tags = true }: { post: PostItem; tags?: boolean }) => (
  <li data-peek={post.slug}>
    <Link href={`/blog/${post.slug}`} className="group flex flex-col gap-2 rounded-lg py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <span className="min-w-0 flex-1">
        <span className="block text-17 leading-snug font-semibold">{post.title}</span>
        <span className="mt-1 block text-15 text-soft">{post.summary}</span>
        {tags && <span className="mt-2 flex flex-wrap gap-1.5">{post.tags.slice(0, 3).map((t) => <Tag key={t}>{t}</Tag>)}</span>}
        <span className="nums mt-2 flex items-center gap-1.5 text-13 text-faint"><CalendarDays size={14} aria-hidden="true" /><time dateTime={post.date}>{formatDate(post.date, 'long')}</time><span aria-hidden="true">·</span>{post.minutes} min read</span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-1.5 text-15 text-soft transition-colors group-hover:text-ink max-sm:hidden" aria-hidden="true">Read more<ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" /></span>
    </Link>
  </li>
)
