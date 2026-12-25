import { ChartSpline, ChevronDown, Gauge, Lightbulb, Play, Tags } from 'lucide-react'
import type { Metadata } from 'next'
import { links } from '@/content/profile'
import { solutions } from '@/content/solutions'
import { formatDate, formatNumber } from '@/lib/format'
import { getStats } from '@/lib/stats'
import { Difficulty, RatingChart, Topics } from '@/modules/dsa'
import { Demo } from '@/modules/demos'
import { Prose } from '@/ui/prose'
import { PageHead, Section } from '@/ui/section'
import { A } from '@/ui/a'

export const revalidate = 86400
export const metadata: Metadata = { title: 'Problem solving', description: 'Contest history, topics, and five algorithm problems explained by the one idea that solves them.', alternates: { canonical: '/dsa' } }

export default async function Dsa() {
  const { leetcode: lc, gfg } = await getStats()
  const href = (id: string) => links.find((l) => l.id === id)?.href
  return (
    <div className="column">
      <PageHead title="Problem solving"><span className="nums">{formatNumber(lc.solved)}</span> problems on <A className="link text-ink" href={href('leetcode')}>LeetCode</A> and <span className="nums">{formatNumber(gfg.solved)}</span> on <A className="link text-ink" href={href('gfg')}>GeeksforGeeks</A>, mostly in C++.</PageHead>
      <Section title="Contest rating" icon={ChartSpline} className="!mt-0">
        <p className="nums mb-5 text-soft">{lc.badge && `${lc.badge}, `}top {Math.ceil(lc.topPercent)}% of LeetCode after {lc.contests} contests.</p>
        <div className="panel"><RatingChart history={lc.history} /></div>
      </Section>
      <Section title="See it run" icon={Play}>
        <p className="-mt-2 mb-5 max-w-[62ch] text-soft">Two classic problems, one step at a time. Pause anywhere and go back.</p>
        <h3 className="mb-3 font-semibold">Sliding window maximum</h3><Demo kind="window" />
        <h3 className="mt-9 mb-3 font-semibold">N-Queens</h3><Demo kind="queens" />
      </Section>
      <Section title="Difficulty" icon={Gauge}><Difficulty {...lc} /></Section>
      <Section title="Topics" icon={Tags}><p className="mb-3 text-soft">Problems solved in each LeetCode topic. One problem can count in several.</p><Topics topics={lc.topics} /></Section>
      <Section title="Five ideas worth keeping" icon={Lightbulb}>
        <p className="mb-5 max-w-[62ch] text-soft">Each of these problems turns on one idea that shows up again elsewhere.</p>
        <div className="border-b border-rule">
          {solutions.map((s) => (
            <details key={s.id} className="row border-t border-rule">
              <summary className="flex items-start gap-4 py-4"><span className="flex-1"><span className="font-semibold">{s.title}</span><span className="block text-15 text-soft">{s.idea}</span></span><ChevronDown size={18} aria-hidden="true" className="chev mt-1 shrink-0 text-faint" /></summary>
              <div className="space-y-4 pb-7">
                <p>{s.why}</p>
                <p className="text-soft"><strong className="font-semibold text-ink">The trap.</strong> {s.trap}</p>
                <Prose>{`\`\`\`cpp\n${s.code}\n\`\`\``}</Prose>
                <p className="text-15 text-soft">{s.cost} <A className="link text-ink" href={s.href}>Problem {s.id}</A></p>
              </div>
            </details>
          ))}
        </div>
      </Section>
      <p className="nums mt-10 text-13 text-faint">LeetCode numbers from {formatDate(lc.checked)}, GeeksforGeeks from {formatDate(gfg.checked)}.</p>
    </div>
  )
}
