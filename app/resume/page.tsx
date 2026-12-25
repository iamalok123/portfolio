import Link from 'next/link'
import { Download, Globe, Mail, SquareArrowOutUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { links, profile, SITE } from '@/content/profile'
import { projects } from '@/content/projects'
import { stack } from '@/content/stack'
import { education, hackathons, jobs } from '@/content/work'
import { formatNumber } from '@/lib/format'
import { getStats } from '@/lib/stats'
import { SocialIcon } from '@/ui/brand'
import { PageHead } from '@/ui/section'
import { A } from '@/ui/a'

export const revalidate = 86400
export const metadata: Metadata = { title: 'Résumé', description: `${profile.name}: skills, experience, projects and education on one page.`, alternates: { canonical: '/resume' } }

const pdf = '/alok-hotta-resume.pdf'

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="mt-6 print:mt-3">
    <h2 className="mb-2.5 border-b border-ink pb-1 text-17 font-semibold print:mb-1.5 print:pb-0.5 print:text-[11pt]">{title}</h2>
    {children}
  </section>
)
const Points = ({ items }: { items: readonly ReactNode[] }) => items.length ? <ul className="mt-1 list-disc space-y-1 pl-5 sm:pl-9 print:mt-0.5 print:space-y-0.5 print:pl-7">{items.map((p, i) => <li key={i}>{p}</li>)}</ul> : null
/** Name on the left, dates on the right, everything else below. */
const Item = ({ name, note, dates, points }: { name: string; note: string; dates: string; points: readonly string[] }) => (
  <div className="not-first:mt-3.5 print:not-first:mt-2">
    <p className="flex items-baseline justify-between gap-4 font-semibold"><span>{name}</span><span className="nums shrink-0">{dates}</span></p>
    <p className="italic">{note}</p>
    <Points items={points} />
  </div>
)

// What each project proves, in one or two lines. Details are in the case studies.
const lines: Record<string, string[]> = {
  zephyr: ['Turns a prompt into a running React app, streamed as it is written and previewed on an isolated cloud machine.', 'Wrote a parser that recovers complete files from replies the model cuts short, covered by 26 tests.'],
  studyflow: ['Answers questions about uploaded PDFs with page numbers, by combining vector search with BM25-style keyword scoring.'],
  'social-ai': ['Schedules posts to five networks, with per-network results and automatic retries after 2, 4 and 8 minutes.'],
  careiq: ['Ranks hospitals against an insurance policy with fixed, explainable rules. Built for a GE HealthCare hackathon.'],
}

export default async function Resume() {
  const { leetcode: lc, gfg } = await getStats()
  const contact = [
    { label: profile.email, href: `mailto:${profile.email}`, icon: <Mail size={14} /> },
    ...links.filter((l) => l.id === 'linkedin' || l.id === 'github' || l.id === 'leetcode').map((l) => ({ label: l.href.replace(/^https:\/\/(www\.)?|\/$/g, ''), href: l.href, icon: <SocialIcon id={l.id} size={14} /> })),
    { label: 'alokhotta.site', href: SITE, icon: <Globe size={14} /> },
  ]
  return (
    <div className="column">
      <div className="no-print"><PageHead title="Résumé">View and download my professional résumé.</PageHead><hr className="mb-8 border-rule" /></div>
      <div className="resume-frame">
        <div className="no-print absolute top-3 right-3 z-10 flex sm:right-7">
          <a href={pdf} download aria-label="Download the PDF" title="Download the PDF" className="resume-tool"><Download size={18} aria-hidden="true" /></a>
          <a href={pdf} target="_blank" rel="noopener" aria-label="Open the PDF in a new tab" title="Open the PDF in a new tab" className="resume-tool"><SquareArrowOutUpRight size={18} aria-hidden="true" /></a>
        </div>
        <article className="resume px-5 pt-16 pb-8 text-15 sm:px-9 sm:pt-9 sm:pb-10">
          <header className="text-center">
            <p className="display text-40 print:text-[24pt]">{profile.name}</p>
            <p className="mt-1.5 print:mt-0.5">{profile.place}</p>
            <ul className="mt-1.5 flex flex-wrap justify-center gap-x-4 print:mt-0.5 print:gap-x-3">
              {contact.map((c) => <li key={c.href}><A className="inline-flex min-h-8 items-center gap-1.5 print:min-h-0" href={c.href}><span aria-hidden="true">{c.icon}</span><span className="underline underline-offset-4">{c.label}</span></A></li>)}
            </ul>
          </header>
          <Block title="Technical skills">
            <ul className="space-y-0.5 sm:pl-4 print:space-y-0 print:pl-3">{stack.map((s) => <li key={s.group}><strong className="font-semibold">{s.group}:</strong> {s.items.join(', ')}</li>)}</ul>
          </Block>
          <Block title="Experience">{jobs.map((r) => <Item key={r.org} name={r.org} note={r.title} dates={r.dates} points={r.points} />)}</Block>
          {/* Full addresses, because the PDF is printed from this page. */}
          <Block title="Projects">
            {projects.filter((p) => lines[p.slug]).map((p) => (
              <div key={p.slug} className="not-first:mt-3.5 print:not-first:mt-2">
                <p className="flex items-baseline justify-between gap-4"><span><Link className="resume-link" href={`${SITE}/projects/${p.slug}`}>{p.name}</Link><span aria-hidden="true"> | </span>{p.tools.slice(0, 6).join(', ')}</span><span className="nums shrink-0 font-semibold">{p.year}</span></p>
                <Points items={lines[p.slug] ?? []} />
              </div>
            ))}
          </Block>
          <Block title="Achievements">
            <Points items={[
              <><strong className="font-semibold">LeetCode {lc.badge}</strong>: rating {formatNumber(lc.rating)}, top {Math.ceil(lc.topPercent)}%, {formatNumber(lc.solved)} problems solved.</>,
              <><strong className="font-semibold">First in college on GeeksforGeeks</strong>: {formatNumber(gfg.solved)} problems solved.</>,
              ...hackathons.map((h) => <><strong className="font-semibold">{h.org}</strong> ({h.dates}): {h.title.charAt(0).toLowerCase() + h.title.slice(1)}.</>),
            ]} />
          </Block>
          <Block title="Education"><Item name={education.org} note={education.title} dates={education.dates} points={education.points} /></Block>
        </article>
      </div>
    </div>
  )
}
