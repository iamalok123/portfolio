import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import { projects, smaller } from '@/content/projects'
import { ProjectCard } from '@/modules/covers/card'
import { Sheet } from '@/modules/covers/sheet'
import { ToolRow } from '@/ui/brand'
import { Peek } from '@/ui/peek'
import { PageHead, Section } from '@/ui/section'
import { A } from '@/ui/a'

export const metadata: Metadata = { title: 'Projects', description: 'Six projects with the problem, the design decisions and what each one cost, plus smaller builds.', alternates: { canonical: '/projects' } }

export default function Projects() {
  return (
    <>
      <div className="column"><PageHead title="Projects">Open one for the problem, how it works, the decisions behind it, and what they cost.</PageHead></div>
      <h2 className="sr-only">Case studies</h2>
      <ul className="wide grid gap-5 sm:grid-cols-2">{projects.map((p) => <ProjectCard key={p.slug} project={p} />)}</ul>
      <div className="column">
        <Section title="Smaller things">
          <Peek items={Object.fromEntries(smaller.map((p) => [p.slug, <Sheet key={p.slug} slug={p.slug} />]))}>
            <ul className="step-back ruled ruled-rows">
              {smaller.map((p) => (
                <li key={p.name} data-peek={p.slug} className="grid items-center gap-x-6 gap-y-2 !py-6 sm:grid-cols-[1fr_auto]">
                  <div><h3 className="font-semibold">{p.name}</h3><p className="mb-2 text-15 text-soft">{p.line}</p><ToolRow names={p.tools} size={16} /></div>
                  <p className="flex gap-2 text-15">
                    {'live' in p && p.live && <A className="btn btn-line !px-4" href={p.live} aria-label={`Open ${p.name}`}>Open<ArrowUpRight size={14} aria-hidden="true" /></A>}
                    <A className="btn btn-line !px-4" href={p.code} aria-label={`Source of ${p.name}`}>Source<ArrowUpRight size={14} aria-hidden="true" /></A>
                  </p>
                </li>
              ))}
            </ul>
          </Peek>
        </Section>
      </div>
    </>
  )
}
