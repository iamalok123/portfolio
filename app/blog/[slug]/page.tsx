import { ArrowRight, CalendarDays, Undo2 } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { profile, SITE } from '@/content/profile'
import { formatDate } from '@/lib/format'
import { getPost, getPosts, related, seriesOf } from '@/lib/posts'
import { Sheet } from '@/modules/covers/sheet'
import { ReadingPill } from '@/modules/pill'
import { Share } from '@/modules/posts'
import { Useful } from '@/modules/useful'
import { Views } from '@/modules/views'
import { Prose } from '@/ui/prose'
import { NextInSeries, SeriesList } from '@/ui/series'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug)
  if (!p) return {}
  return { title: p.title, description: p.summary, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { type: 'article', publishedTime: p.date, modifiedTime: p.updated, authors: [profile.name], tags: p.tags } }
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()
  const parts = seriesOf(post)
  const data = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.summary, datePublished: post.date, dateModified: post.updated ?? post.date, url: `${SITE}/blog/${post.slug}`, author: { '@type': 'Person', name: profile.name, url: SITE } }
  return (
    <article className="column">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
      <ReadingPill title={post.title} headings={post.headings} minutes={post.minutes} />
      <Link href="/blog" className="mt-8 inline-flex min-h-11 items-center gap-2 text-15 text-soft hover:text-ink sm:mt-14"><Undo2 size={16} aria-hidden="true" />Back to blog</Link>
      <div className="is-live mt-3"><Sheet slug={post.slug} /></div>
      <header className="mt-8 mb-9 border-b border-rule pb-5">
        <h1 className="display text-[clamp(2.1rem,6.4vw,2.9rem)] leading-[1.08]">{post.title}</h1>
        <p className="mt-3 text-20 text-soft">{post.summary}</p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="nums flex items-center gap-1.5 text-15 text-soft"><CalendarDays size={16} aria-hidden="true" /><span><time dateTime={post.date}>{formatDate(post.date, 'long')}</time>{post.updated && <>, updated <time dateTime={post.updated}>{formatDate(post.updated, 'long')}</time></>}, {post.minutes} min<Views slug={post.slug} /></span></p>
          <Share title={post.title} />
        </div>
      </header>
      <SeriesList post={post} parts={parts} />
      <div data-article><Prose>{post.body}</Prose></div>
      <p className="mt-12 flex flex-wrap gap-2">{post.tags.map((t) => <Link key={t} className="chip" href={`/blog?tag=${encodeURIComponent(t)}`}>{t}</Link>)}</p>
      <Useful slug={post.slug} />
      <NextInSeries post={post} parts={parts} />
      <section className="mt-14">
        <h2 className="display mb-4 text-28">Read next</h2>
        <ul className="step-back grid gap-5 sm:grid-cols-2">
          {related(post).map((p) => (
            <li key={p.slug}><Link href={`/blog/${p.slug}`} className="card cover-link group block"><Sheet slug={p.slug} /><span className="block px-2 pt-3 pb-2"><span className="block font-semibold">{p.title}</span><span className="mt-0.5 block text-15 text-soft">{p.summary}</span></span></Link></li>
          ))}
        </ul>
        <p className="mt-6"><Link href="/blog" className="link group inline-flex min-h-11 items-center gap-1.5 text-15">All posts<ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" /></Link></p>
      </section>
    </article>
  )
}
