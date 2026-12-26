import { ArrowRight, ArrowUpRight, Undo2 } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { profile, SITE } from '@/content/profile'
import { pieceFor } from '@/content/lab'
import { getProject, projects } from '@/content/projects'
import { Cover } from '@/modules/covers'
import { Sheet } from '@/modules/covers/sheet'
import { Demo } from '@/modules/demos'
import { Live } from '@/modules/live'
import { PauseButton } from '@/ui/pause-button'
import { ReadingPill } from '@/modules/pill'
import { ToolRow } from '@/ui/brand'
import { A } from '@/ui/a'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug)
  if (!p) return {}
  return { title: `${p.name}: ${p.line.replace(/\.$/, '')}`, description: p.summary, alternates: { canonical: `/projects/${p.slug}` } }
}

const Part = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section aria-labelledby={id} className="mt-14 sm:mt-16"><h2 id={id} className="display mb-4 text-28">{title}</h2>{children}</section>
)
const Text = ({ items }: { items: string[] }) => <div className="max-w-[66ch] space-y-4">{items.map((t) => <p key={t}>{t}</p>)}</div>

export default async function CaseStudy({ params }: Props) {
  const p = getProject((await params).slug)
  if (!p) notFound()
  const piece = pieceFor[p.slug]
  const next = projects[(projects.indexOf(p) + 1) % projects.length]!
  const parts = [
    { id: 'problem', text: 'The problem' },
    ...(p.broke ? [{ id: 'broke', text: p.broke.title }] : []),
    { id: 'how', text: 'How it works' },
    ...(p.demo ? [{ id: 'demo', text: 'Try it' }] : []),
    ...(p.decisions.length ? [{ id: 'decisions', text: 'Decisions' }] : []),
    ...(p.evidence.length ? [{ id: 'evidence', text: 'See for yourself' }] : []),
    ...(p.next.length ? [{ id: 'next', text: 'What I’d change' }] : []),
  ]
  const data = { '@context': 'https://schema.org', '@type': 'SoftwareSourceCode', name: p.name, description: p.summary, url: `${SITE}/projects/${p.slug}`, dateCreated: p.year, author: { '@type': 'Person', name: profile.name, url: SITE }, codeRepository: p.links.find((l) => l.href.includes('github.com'))?.href }

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
      <ReadingPill title={p.name} headings={parts} />
      <header className="column pt-8 sm:pt-14">
        <Link href="/projects" className="mb-5 inline-flex min-h-11 items-center gap-2 text-15 text-soft hover:text-ink"><Undo2 size={16} aria-hidden="true" />Back to projects</Link>
        <h1 className="display text-[clamp(2.5rem,8vw,3.5rem)] leading-none">{p.name}</h1>
        <p className="mt-4 max-w-[40ch] text-20 text-balance">{p.line} <span className="text-soft">{p.summary}</span></p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-15 text-soft"><span>{p.year}. {p.role}. {p.team}.</span><ToolRow names={p.tools} /></div>
        <div className="mt-5 flex flex-wrap gap-3">
          {p.links.map((l, i) => <A key={l.href} href={l.href} className={`btn ${i ? 'btn-line' : 'btn-ink'}`}>{l.label}<ArrowUpRight size={16} aria-hidden="true" /></A>)}
        </div>
      </header>
      <div className="column is-live mt-8">
        <Sheet slug={p.slug} />
      </div>

      <div className="column" data-article>
        <Part id="problem" title="The problem"><Text items={p.problem} /></Part>
        {p.broke && <Part id="broke" title={p.broke.title}><Text items={p.broke.body} /></Part>}
        <Part id="how" title="How it works">
          <div className="is-live mb-6"><Cover slug={p.slug} pop={p.pop} /></div>
          <ol className="border-b border-rule">
            {p.steps.map((s, i) => (
              <li key={s.title} className="grid gap-x-6 border-t border-rule py-4 sm:grid-cols-[11rem_1fr]">
                <h3 className="font-semibold"><span className="nums mr-2 font-normal text-faint">{i + 1}</span>{s.title}</h3><p className="text-15 text-soft">{s.body}</p>
              </li>
            ))}
          </ol>
          {piece && <figure className="mt-8"><Live kind={piece} /><figcaption className="mt-3 flex min-h-11 items-center justify-between gap-4 text-13 text-soft">The same steps, acted out with made-up data.<PauseButton /></figcaption></figure>}
        </Part>
        {p.demo && <Part id="demo" title="Try it"><Demo kind={p.demo} pop={p.pop} /></Part>}
        {p.decisions.length > 0 && (
          <Part id="decisions" title="Decisions">
            <ul className="border-b border-rule">
              {p.decisions.map((d) => (
                <li key={d.choice} className="border-t border-rule py-5">
                  <h3 className="font-semibold">{d.choice}</h3>
                  <dl className="mt-2 grid gap-x-6 gap-y-3 text-15 sm:grid-cols-3">
                    {([['Instead of', d.instead], ['Why', d.why], ['Cost', d.cost]] as const).map(([k, v]) => <div key={k}><dt className="text-13 text-faint">{k}</dt><dd className="text-soft">{v}</dd></div>)}
                  </dl>
                </li>
              ))}
            </ul>
          </Part>
        )}
        {p.evidence.length > 0 && (
          <Part id="evidence" title="See for yourself">
            <ul className="space-y-1">{p.evidence.map((e) => <li key={e.href}><A className="link inline-flex items-center gap-1.5 py-1.5" href={e.href}>{e.text}<ArrowUpRight size={15} aria-hidden="true" className="shrink-0" /></A></li>)}</ul>
          </Part>
        )}
        {p.next.length > 0 && <Part id="next" title="What I’d change"><Text items={p.next} /></Part>}
        <p className="mt-14 text-15 text-soft">Built with {p.tools.join(', ')}.</p>
      </div>
      <nav aria-label="Next project" className="column mt-14">
        <Link href={`/projects/${next.slug}`} className="cover-link group grid items-center gap-5 rounded-[14px] border-t border-rule pt-8 sm:grid-cols-[240px_1fr_auto]">
          <Sheet slug={next.slug} />
          <span><span className="text-15 text-soft">Next project</span><span className="display block text-28">{next.name}</span><span className="text-15 text-soft">{next.line}</span></span>
          <ArrowRight aria-hidden="true" className="text-faint transition-transform duration-200 group-hover:translate-x-1 max-sm:hidden" />
        </Link>
      </nav>
    </article>
  )
}
