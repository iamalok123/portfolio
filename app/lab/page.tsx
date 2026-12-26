import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { lab, pieces } from '@/content/lab'
import { getProject } from '@/content/projects'
import { getPost } from '@/lib/posts'
import { Carousel } from '@/modules/carousel'
import { Demo } from '@/modules/demos'
import { Lens } from '@/modules/lens'
import { Live } from '@/modules/live'
import { PauseButton } from '@/ui/pause-button'
import { PageHead } from '@/ui/section'
import { liveData } from '../live-data'

export const revalidate = 86400
export const metadata: Metadata = { title: 'Lab', description: 'Small live components from real projects, and nine demos you can take apart: a retrying scheduler, a JSON repairer, a search ranker and more.', alternates: { canonical: '/lab' } }

export default async function Lab() {
  const data = await liveData()
  return (
    <div className="column">
      <PageHead title="Lab">Small interfaces that act out what my projects do. Scroll sideways, and touch everything.</PageHead>
      <section aria-label="Components">
        <Carousel tall label="Components" foot={<PauseButton />}>
          {pieces.map((x) => (
            <li key={x.kind} id={x.kind}>
              <Live kind={x.kind} data={data} />
              <h2 className="mt-3 font-semibold">{x.title}</h2>
              <p className="text-15 text-soft">{x.text}</p>
              {x.seen && <Link href={x.seen.href} className="inline-flex min-h-9 items-center gap-1.5 text-13 text-soft hover:text-ink">Used on {x.seen.label}<ArrowRight size={13} aria-hidden="true" /></Link>}
            </li>
          ))}
        </Carousel>
        <p className="mt-4 text-13 text-faint">The names in these are made up. The rules, the scores and my rating are real.</p>
      </section>

      <section className="mt-20 sm:mt-24">
        <h2 className="display text-40">Take them apart</h2>
        <p className="mt-2 mb-6 max-w-[56ch] text-soft">The same ideas at full size, with every control exposed. Break them if you like.</p>
        <nav aria-label="Demos" className="mb-12 flex flex-wrap gap-2">{lab.map((x) => <a key={x.id} href={`#${x.id}`} className="chip">{x.title}</a>)}</nav>
        <div className="ruled ruled-parts">
          {lab.map((x) => {
            const p = x.project ? getProject(x.project) : undefined
            const post = x.post ? getPost(x.post) : undefined
            return (
              <section key={x.id} id={x.id} aria-labelledby={`${x.id}-title`}>
                <h3 id={`${x.id}-title`} className="display text-28">{x.title}</h3>
                <p className="mt-2 mb-5 max-w-[62ch] text-soft">{x.text}</p>
                {x.kind === 'lens' ? <Lens className="h-[220px] sm:h-[270px]" /> : <Demo kind={x.kind} pop={p?.pop} />}
                {(p || post) && <p className="mt-4 flex flex-wrap gap-x-5 text-15">{p && <Link className="link inline-block py-1" href={`/projects/${p.slug}`}>From {p.name}</Link>}{post && <Link className="link inline-block py-1" href={`/blog/${post.slug}`}>Read: {post.title}</Link>}</p>}
              </section>
            )
          })}
        </div>
      </section>
    </div>
  )
}
