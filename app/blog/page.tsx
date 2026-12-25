import { Rss } from 'lucide-react'
import type { Metadata } from 'next'
import { getPosts } from '@/lib/posts'
import { Sheet } from '@/modules/covers/sheet'
import { PostList } from '@/modules/posts'
import { PageHead } from '@/ui/section'

const about = 'What I learn while building: AI that breaks, systems that recover, and a lot of algorithms.'
export const metadata: Metadata = { title: 'Blog', description: about, alternates: { canonical: '/blog' } }

export default function Blog() {
  const posts = getPosts().map(({ slug, title, summary, date, minutes, tags }) => ({ slug, title, summary, date, minutes, tags }))
  return (
    <div className="column">
      <PageHead title="Blog">{about}</PageHead>
      <PostList posts={posts} covers={Object.fromEntries(posts.map((p) => [p.slug, <Sheet key={p.slug} slug={p.slug} />]))} />
      <p className="mt-8 text-15 text-soft"><a className="link inline-flex items-center gap-1.5 py-1.5" href="/rss.xml"><Rss size={14} aria-hidden="true" />Follow with RSS</a></p>
    </div>
  )
}
