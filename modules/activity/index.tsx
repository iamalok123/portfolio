import type { GitHub } from '@/lib/fetch-stats'
import { formatDate, formatNumber } from '@/lib/format'
import { Calendar } from './calendar'
import { A } from '@/ui/a'

/** A year of GitHub in green: the numbers, the calendar and what each shade means. */
export function Activity({ data }: { data: GitHub }) {
  const first = new Date(`${data.days[0]?.date}T00:00:00Z`).getUTCDay()
  const busiest = data.days.reduce((a, b) => (b.count > a.count ? b : a))
  const months = data.days.flatMap((d, i) => (d.date.endsWith('-01') ? [{ col: Math.floor((i + first) / 7), name: new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' }).format(new Date(d.date)) }] : []))
  const facts = [[formatNumber(data.total), 'contributions'], [data.activeDays, 'active days'], [data.longestStreak, 'days, longest streak'], [busiest.count, `on ${formatDate(busiest.date)}, the busiest day`]] as const
  return (
    <div className="panel">
      <dl className="mb-5 grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-4">{facts.map(([n, label]) => <div key={label} className="flex flex-col-reverse justify-end"><dt className="text-13 text-soft">{label}</dt><dd className="nums text-20 font-semibold">{n}</dd></div>)}</dl>
      <Calendar first={first} start={data.days[0]!.date} levels={data.days.map((d) => d.level).join('')} counts={data.days.map((d) => d.count)} months={months} label={`GitHub activity for the last year: ${data.total} contributions on ${data.activeDays} days.`} />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-13 text-soft">
        <A className="link" href="https://github.com/iamalok123">@iamalok123 on GitHub</A>
        <span className="flex items-center gap-1.5" aria-hidden="true">Less{[0, 1, 2, 3, 4].map((i) => <span key={i} className="size-2.5 rounded-[2.5px]" style={{ background: `var(--cell-${i})` }} />)}More</span>
      </div>
    </div>
  )
}
