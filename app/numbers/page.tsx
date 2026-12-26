import { BookOpenCheck, GitCommitHorizontal, Sigma } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { allReads } from '@/lib/counts'
import { formatDate, formatNumber } from '@/lib/format'
import { byMonth } from '@/lib/months'
import { getPosts } from '@/lib/posts'
import { getStats } from '@/lib/stats'
import { Climb } from '@/modules/live/climb'
import { MonthBars, MostRead } from '@/modules/numbers'
import { PageHead, Section } from '@/ui/section'

export const revalidate = 3600
/** Below this many reads the order is shown, but not the numbers. */
const ENOUGH = 500
export const metadata: Metadata = { title: 'Numbers', description: 'The most-read posts, a year of code by month, and problems solved. Each number says where it comes from.', alternates: { canonical: '/numbers' } }

export default async function Numbers() {
  const posts = getPosts()
  const [{ github, leetcode, gfg }, reads] = await Promise.all([getStats(), allReads(posts.map((p) => p.slug))])
  const total = reads?.reduce((n, r) => n + r.count, 0) ?? 0
  const top = (reads ?? []).filter((r) => r.count > 0).slice(0, 5).map((r) => ({ ...r, title: posts.find((p) => p.slug === r.slug)!.title }))
  const facts = [
    ...(total >= ENOUGH ? [[formatNumber(total), 'reads of my posts']] : []),
    [formatNumber(posts.length), 'posts written'], [formatNumber(github.total), 'GitHub contributions in a year'], [formatNumber(leetcode.solved), 'LeetCode problems solved'],
  ] as [string, string][]
  return (
    <div className="column">
      <PageHead title="Numbers">What gets read and how much I build, counted by machines.</PageHead>
      <dl className={`grid grid-cols-2 gap-x-6 gap-y-5 border-y border-rule py-6 ${facts.length === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-3'}`}>{facts.map(([n, label]) => <div key={label} className="flex flex-col-reverse justify-end"><dt className="text-13 leading-snug text-soft">{label}</dt><dd className="nums text-28 font-semibold">{n}</dd></div>)}</dl>
      {top.length > 0 && <Section title="Most read" icon={BookOpenCheck}><MostRead posts={top} counts={total >= ENOUGH} /><p className="mt-4 text-13 text-faint">Counted on this site, one read a visit. Refreshed every hour.</p></Section>}
      <Section title="A year of code" icon={GitCommitHorizontal}><MonthBars months={byMonth(github.days)} unit="Contributions" /><p className="mt-4 text-13 text-faint">From GitHub, {formatDate(github.checked)}. The last month is still going.</p></Section>
      <Section title="Problems" icon={Sigma}><div className="mb-5"><Climb history={leetcode.history} /></div><p className="nums max-w-[62ch]">{formatNumber(leetcode.solved)} on LeetCode, {formatNumber(leetcode.hard)} of them hard, and {formatNumber(gfg.solved)} on GeeksforGeeks. {leetcode.contests} contests, with a rating of {formatNumber(leetcode.rating)}. <Link className="link" href="/dsa">The charts are on their own page.</Link></p><p className="mt-4 text-13 text-faint">From LeetCode, {formatDate(leetcode.checked)}, and GeeksforGeeks, {formatDate(gfg.checked)}.</p></Section>
    </div>
  )
}
