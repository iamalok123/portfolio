import { Briefcase, FolderOpen, Globe, GraduationCap, Layers, Mail, MapPin, Trophy, type LucideIcon } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { links, profile } from '@/content/profile'
import { projects } from '@/content/projects'
import { stack } from '@/content/stack'
import { education, hackathons, jobs } from '@/content/work'
import { formatNumber } from '@/lib/format'
import { getStats } from '@/lib/stats'
import { Sheet } from '@/modules/covers/sheet'
import { ResumeBar } from '@/modules/resume'
import { SocialIcon, ToolIcon, ToolRow } from '@/ui/brand'
import { Peek } from '@/ui/peek'

export const revalidate = 86400
export const metadata: Metadata = { title: 'Résumé', description: `${profile.name}: experience, projects and education on one page.`, alternates: { canonical: '/resume' } }

const parts = [{ id: 'experience', label: 'Experience' }, { id: 'projects', label: 'Projects' }, { id: 'achievements', label: 'Achievements' }, { id: 'education', label: 'Education' }, { id: 'skills', label: 'Skills' }]

const Block = ({ id, title, icon: Icon, children }: { id: string; title: string; icon: LucideIcon; children: ReactNode }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="mt-10 scroll-mt-24 print:mt-3.5">
    <h2 id={`${id}-title`} className="display mb-4 flex items-center gap-2.5 border-b border-rule pb-2 text-[1.45rem] print:mb-1.5 print:pb-0.5 print:font-sans print:text-[10.5pt] print:font-semibold print:tracking-normal"><Icon size={18} strokeWidth={1.7} aria-hidden="true" className="text-soft print:hidden" />{title}</h2>
    {children}
  </section>
)
const Points = ({ items }: { items: readonly string[] }) => items.length ? <ul className="mt-1.5 list-disc space-y-1 pl-4 text-soft marker:text-faint print:mt-0 print:space-y-0.5 print:text-ink">{items.map((p) => <li key={p}>{p}</li>)}</ul> : null
/** Name and dates on one line, everything else below. */
const Item = ({ name, note, dates, points, tools }: { name: ReactNode; note: string; dates: string; points: readonly string[]; tools?: readonly string[] }) => (
  <div className="py-2.5 first:pt-0 last:pb-0 print:py-0.5">
    <p className="flex items-baseline justify-between gap-4"><span><strong className="text-17 font-semibold print:text-[1em]">{name}</strong><span className="text-soft max-sm:block sm:before:content-[',_'] print:inline print:before:content-[',_']">{note}</span></span><span className="nums shrink-0 text-soft">{dates}</span></p>
    <Points items={points} />
    {tools && <div className="mt-2.5 print:hidden"><ToolRow names={tools} size={16} /></div>}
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
  const shown = projects.filter((p) => lines[p.slug])
  const glance = [['Now', 'Intern at RSPL'], ['Builds', 'Full-stack AI products'], ['LeetCode', `${formatNumber(lc.rating)}, top ${Math.ceil(lc.topPercent)}%`], ['Graduates', '2027']] as const
  return (
    <div className="column pt-14 sm:pt-20 print:pt-0">
      <div className="no-print">
        <h1 className="display text-40 sm:text-[3.25rem] sm:leading-none">Résumé</h1>
        <p className="mt-3 text-20 text-soft">The short version is right here. The full page is below.</p>
        <dl className="my-7 grid grid-cols-2 gap-3 sm:grid-cols-4">{glance.map(([k, v]) => <div key={k} className="panel !p-4"><dt className="text-13 text-soft">{k}</dt><dd className="nums mt-0.5 text-15 leading-snug font-semibold">{v}</dd></div>)}</dl>
      </div>
      <ResumeBar parts={parts} />
      <article className="resume rounded-[18px] border border-rule bg-card p-6 text-15 shadow-[0_30px_60px_-40px_rgb(0_0_0/0.4)] sm:p-11 print:rounded-none print:border-0 print:shadow-none">
        <header>
          <p className="display text-[2.2rem] leading-tight print:text-[22pt]">{profile.name}</p>
          <p className="mt-1 text-soft">{profile.role}<span className="mx-2 text-faint" aria-hidden="true">·</span><MapPin size={14} aria-hidden="true" className="mr-1 inline -translate-y-px print:hidden" />{profile.place}</p>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 print:mt-1">
            <a className="link inline-flex items-center gap-1.5 py-1 print:py-0" href={`mailto:${profile.email}`}><Mail size={14} aria-hidden="true" className="print:hidden" />{profile.email}</a>
            <a className="link inline-flex items-center gap-1.5 py-1 print:py-0" href="https://www.alokhotta.site"><Globe size={14} aria-hidden="true" className="print:hidden" />alokhotta.site</a>
            {links.filter((l) => l.id !== 'x').map((l) => <a key={l.id} className="link inline-flex items-center gap-1.5 py-1 print:py-0" href={l.href}><span className="print:hidden"><SocialIcon id={l.id} size={14} /></span>{l.label}</a>)}
          </p>
        </header>
        <Block id="experience" title="Experience" icon={Briefcase}>{jobs.map((r) => <Item key={r.org} name={r.org} note={r.title} dates={r.dates} points={r.points} tools={r.tools} />)}</Block>
        <Block id="projects" title="Projects" icon={FolderOpen}>
          <Peek items={Object.fromEntries(shown.map((p) => [p.slug, <Sheet key={p.slug} slug={p.slug} />]))}>
            {shown.map((p) => <div key={p.slug} data-peek={p.slug} className="border-rule not-first:border-t not-first:pt-3 not-last:pb-3"><Item name={<Link className="link" href={`/projects/${p.slug}`}>{p.name}</Link>} note={p.line.replace(/\.$/, '')} dates={p.year} points={lines[p.slug] ?? []} tools={p.tools.slice(0, 6)} /><p className="hidden pl-4 print:block">Built with {p.tools.slice(0, 5).join(', ')}.</p></div>)}
          </Peek>
        </Block>
        <Block id="achievements" title="Achievements" icon={Trophy}>
          <ul className="list-disc space-y-1.5 pl-4 text-soft marker:text-faint print:space-y-0 print:text-ink [&_strong]:font-semibold [&_strong]:text-ink">
            <li className="nums"><strong>LeetCode {lc.badge}</strong>: rating {formatNumber(lc.rating)}, top {Math.ceil(lc.topPercent)}%, {formatNumber(lc.solved)} problems solved.</li>
            <li className="nums"><strong>First in college on GeeksforGeeks</strong>: {formatNumber(gfg.solved)} problems solved.</li>
            {hackathons.map((h) => <li key={h.org}><strong>{h.org}</strong> ({h.dates}): {h.title.charAt(0).toLowerCase() + h.title.slice(1)}.</li>)}
          </ul>
        </Block>
        <Block id="education" title="Education" icon={GraduationCap}><Item name={education.org} note={education.title} dates={education.dates} points={education.points} /></Block>
        <Block id="skills" title="Skills" icon={Layers}>
          <dl className="space-y-3 print:space-y-0">{stack.map((s) => (
            <div key={s.group} className="grid gap-x-5 gap-y-1.5 sm:grid-cols-[6.5rem_1fr] print:flex print:gap-2">
              <dt className="font-semibold">{s.group}</dt>
              <dd><ul className="flex flex-wrap gap-x-4 gap-y-1.5 print:gap-x-0">{s.items.map((n, i) => <li key={n} className="inline-flex items-center gap-1.5"><span className="print:hidden"><ToolIcon name={n} size={15} /></span><span>{n}{i < s.items.length - 1 && <span className="hidden print:inline">,&nbsp;</span>}</span></li>)}</ul></dd>
            </div>
          ))}</dl>
        </Block>
      </article>
      <p className="no-print mt-5 text-center text-15 text-soft">Hiring? <a className="link text-ink" href={`mailto:${profile.email}`}>Write to me</a> or <a className="link text-ink" href={profile.booking}>book a call</a>.</p>
    </div>
  )
}
