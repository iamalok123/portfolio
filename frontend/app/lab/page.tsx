import type { Metadata } from 'next'
import Link from 'next/link'
import { lab } from '@/content/lab'
import { getProject } from '@/content/projects'
import { getPost } from '@/lib/posts'
import { Demo } from '@/modules/demos'
import { Lens } from '@/modules/lens'
import { PageHead, Section } from '@/ui/section'

export const metadata: Metadata = { title: 'Lab', description: 'Small working pieces of real projects: a retrying scheduler, a JSON repairer, a search ranker, and algorithms you can step through.', alternates: { canonical: '/lab' } }

export default function Lab() {
  return (
    <div className="column">
      <PageHead title="Lab">Small working pieces of my projects. Break them if you like.</PageHead>
      <nav aria-label="Demos" className="mb-14 flex flex-wrap gap-2">{lab.map((x) => <a key={x.id} href={`#${x.id}`} className="chip">{x.title}</a>)}</nav>
      {lab.map((x, i) => {
        const p = x.project ? getProject(x.project) : undefined
        const post = x.post ? getPost(x.post) : undefined
        return (
          <Section key={x.id} id={x.id} title={x.title} className={i ? '' : '!mt-0'}>
            <p className="-mt-2 mb-5 max-w-[62ch] text-soft">{x.text}</p>
            {x.kind === 'lens' ? <Lens className="h-[220px] sm:h-[270px]" /> : <Demo kind={x.kind} pop={p?.pop} />}
            {(p || post) && <p className="mt-4 flex flex-wrap gap-x-5 text-15">{p && <Link className="link inline-block py-1" href={`/projects/${p.slug}`}>From {p.name}</Link>}{post && <Link className="link inline-block py-1" href={`/blog/${post.slug}`}>Read: {post.title}</Link>}</p>}
          </Section>
        )
      })}
    </div>
  )
}
