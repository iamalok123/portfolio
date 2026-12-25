import { ArrowRight, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import type { Post } from '@/lib/posts'

/** Where a post sits in its series, with the other parts one tap away. */
export function SeriesList({ post, parts }: { post: Post; parts: Post[] }) {
  const at = parts.findIndex((p) => p.slug === post.slug)
  if (parts.length < 2 || at < 0) return null
  return (
    <details className="row mb-9 rounded-[14px] border border-rule px-5">
      <summary className="flex min-h-14 items-center gap-3 py-3 text-15"><span className="flex-1"><span className="text-soft">Part {at + 1} of {parts.length} in </span><span className="font-semibold">{post.series!.name}</span></span><ChevronDown size={18} aria-hidden="true" className="chev shrink-0 text-faint" /></summary>
      <ol className="pb-3">
        {parts.map((p, i) => <li key={p.slug} className="flex items-baseline gap-3 border-t border-rule py-2.5 text-15"><span className="nums text-faint">{i + 1}</span>{i === at ? <span aria-current="page" className="font-semibold">{p.title}</span> : <Link className="link" href={`/blog/${p.slug}`}>{p.title}</Link>}</li>)}
      </ol>
    </details>
  )
}
export function NextInSeries({ post, parts }: { post: Post; parts: Post[] }) {
  const next = parts[parts.findIndex((p) => p.slug === post.slug) + 1]
  if (!post.series || !next) return null
  return <Link href={`/blog/${next.slug}`} className="card group mt-10 flex items-center gap-4 !p-5"><span className="flex-1"><span className="block text-13 text-soft">Next in {post.series.name}</span><span className="block font-semibold">{next.title}</span></span><ArrowRight size={18} aria-hidden="true" className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" /></Link>
}
