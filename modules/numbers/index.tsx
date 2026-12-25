import Link from 'next/link'
import { formatNumber } from '@/lib/format'

export type Month = { key: string; name: string; count: number }

/** One bar a month. Point at one for its number; the table below has them all. */
export function MonthBars({ months, unit }: { months: Month[]; unit: string }) {
  const max = Math.max(1, ...months.map((m) => m.count))
  const top = months.findIndex((m) => m.count === max)
  return (
    <figure>
      <div role="img" aria-label={`${unit} by month. Most in ${months[top]!.name}: ${max}.`} className="flex h-52 items-end border-b border-rule">
        {months.map((m, i) => (
          <div key={m.key} className="group relative flex h-full flex-1 flex-col items-center justify-end">
            <span className={`nums mb-1.5 text-13 ${i === top || i === months.length - 1 ? 'text-ink' : 'text-ink opacity-0 group-hover:opacity-100'}`}>{formatNumber(m.count)}</span>
            <span className="w-3/5 max-w-6 rounded-t-[4px] bg-[var(--cell-3)] transition-opacity group-hover:opacity-75" style={{ height: `${(m.count / max) * 82}%`, minHeight: m.count ? 2 : 0 }} />
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="mt-2 flex text-13 text-soft">{months.map((m, i) => <span key={m.key} className={`flex-1 text-center ${i % 2 ? 'max-sm:invisible' : ''}`}>{m.name.slice(0, 3)}</span>)}</div>
      <details className="row mt-4 text-15"><summary className="inline-flex min-h-11 items-center text-soft"><span className="link">See the table</span></summary>
        <table className="nums w-full"><thead className="text-left text-13 text-soft"><tr><th className="py-2 font-normal">Month</th><th className="py-2 text-right font-normal">{unit}</th></tr></thead><tbody>{months.map((m) => <tr key={m.key} className="border-t border-rule"><td className="py-2">{m.name}</td><td className="py-2 text-right">{formatNumber(m.count)}</td></tr>)}</tbody></table>
      </details>
    </figure>
  )
}

export function MostRead({ posts, counts }: { posts: { slug: string; title: string; count: number }[]; counts: boolean }) {
  const max = posts[0]?.count || 1
  return (
    <ol>
      {posts.map((p) => (
        <li key={p.slug} className="py-2.5 text-15">
          <span className="nums flex justify-between gap-6"><Link className="link" href={`/blog/${p.slug}`}>{p.title}</Link>{counts && <span className="shrink-0 text-soft">{formatNumber(p.count)}</span>}</span>
          <span aria-hidden="true" className="mt-1.5 block h-1.5 rounded-full bg-wash"><span className="block h-full rounded-full bg-[var(--cell-3)]" style={{ width: `${(p.count / max) * 100}%` }} /></span>
        </li>
      ))}
    </ol>
  )
}
