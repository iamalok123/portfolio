import type { ReactNode } from 'react'
import type { GitHub, LeetCode } from '@/lib/fetch-stats'
import { formatNumber } from '@/lib/format'
import { A } from '@/ui/a'

/** One quiet sentence of numbers. Each links to the profile it comes from. */
export function Proof({ leetcode, github, gfg }: { leetcode: LeetCode; github: GitHub; gfg: { instituteRank: number } }) {
  const items: { value: string; text: string; href: string }[] = [
    { value: formatNumber(leetcode.solved), text: 'LeetCode problems', href: 'https://leetcode.com/u/_alok_123/' },
    { value: formatNumber(leetcode.rating), text: `contest rating, top ${Math.ceil(leetcode.topPercent)}%`, href: 'https://leetcode.com/u/_alok_123/' },
    { value: `#${gfg.instituteRank}`, text: 'in my college on GeeksforGeeks', href: 'https://www.geeksforgeeks.org/user/alokho6azw/' },
    { value: formatNumber(github.total), text: 'GitHub contributions this year', href: 'https://github.com/iamalok123' },
  ]
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-rule py-5 sm:grid-cols-4">
      {items.map((i): ReactNode => (
        <li key={i.text}>
          <A href={i.href} className="group block text-13 leading-snug text-soft">
            <span className="nums block text-17 font-semibold text-ink">{i.value}</span>
            <span className="underline decoration-transparent underline-offset-4 group-hover:decoration-current">{i.text}</span>
          </A>
        </li>
      ))}
    </ul>
  )
}
