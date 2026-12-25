// Reads public profile numbers from LeetCode and GitHub.
// Every response is validated, so a changed page or API can't put nonsense on the site.
import { z } from 'zod'

export const HANDLES = { leetcode: '_alok_123', github: 'iamalok123' } as const

export const leetcodeSchema = z.object({
  solved: z.number().int().positive(),
  easy: z.number().int(),
  medium: z.number().int(),
  hard: z.number().int(),
  rating: z.number().int().positive(),
  topPercent: z.number().positive(),
  contests: z.number().int(),
  badge: z.string(),
  history: z.array(z.object({ t: z.number(), rating: z.number() })).min(2),
  topics: z.array(z.object({ name: z.string(), solved: z.number() })).min(5),
  checked: z.string(),
})
export const githubSchema = z.object({
  total: z.number().int().positive(),
  activeDays: z.number().int(),
  longestStreak: z.number().int(),
  days: z.array(z.object({ date: z.string(), level: z.number().min(0).max(4), count: z.number() })).min(300),
  checked: z.string(),
})
export type LeetCode = z.infer<typeof leetcodeSchema>
export type GitHub = z.infer<typeof githubSchema>

const today = () => new Date().toISOString().slice(0, 10)
/** Kept for a day by Next.js; gives up after nine seconds. */
const fresh = () => ({ next: { revalidate: 86_400 }, signal: AbortSignal.timeout(9_000) }) as RequestInit

const QUERY = `query ($u: String!) {
  matchedUser(username: $u) {
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    tagProblemCounts {
      advanced { tagName problemsSolved }
      intermediate { tagName problemsSolved }
      fundamental { tagName problemsSolved }
    }
  }
  userContestRanking(username: $u) { attendedContestsCount rating topPercentage badge { name } }
  userContestRankingHistory(username: $u) { attended rating contest { startTime } }
}`

export async function fetchLeetCode(): Promise<LeetCode> {
  const res = await fetch('https://leetcode.com/graphql', {
    ...fresh(),
    method: 'POST',
    headers: { 'content-type': 'application/json', referer: 'https://leetcode.com/' },
    body: JSON.stringify({ query: QUERY, variables: { u: HANDLES.leetcode } }),
  })
  if (!res.ok) throw new Error(`LeetCode answered ${res.status}`)
  const { data } = await res.json()
  const count = (d: string) =>
    data.matchedUser.submitStatsGlobal.acSubmissionNum.find((r: { difficulty: string }) => r.difficulty === d)?.count
  const tags = Object.values(data.matchedUser.tagProblemCounts).flat() as { tagName: string; problemsSolved: number }[]
  return leetcodeSchema.parse({
    solved: count('All'),
    easy: count('Easy'),
    medium: count('Medium'),
    hard: count('Hard'),
    rating: Math.round(data.userContestRanking.rating),
    topPercent: data.userContestRanking.topPercentage,
    contests: data.userContestRanking.attendedContestsCount,
    badge: data.userContestRanking.badge?.name ?? '',
    history: data.userContestRankingHistory
      .filter((h: { attended: boolean }) => h.attended)
      .map((h: { rating: number; contest: { startTime: number } }) => ({ t: h.contest.startTime, rating: Math.round(h.rating) })),
    topics: tags
      .map((t) => ({ name: t.tagName, solved: t.problemsSolved }))
      .sort((a, b) => b.solved - a.solved)
      .slice(0, 14),
    checked: today(),
  })
}

export async function fetchGitHub(): Promise<GitHub> {
  const res = await fetch(`https://github.com/users/${HANDLES.github}/contributions`, {
    ...fresh(),
    headers: { 'x-requested-with': 'XMLHttpRequest' },
  })
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`)
  return parseContributions(await res.text())
}

export function parseContributions(html: string): GitHub {
  const counts = new Map<string, number>()
  for (const [, id = '', text = ''] of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)</g)) {
    counts.set(id, Number.parseInt(text.replace(/,/g, ''), 10) || 0)
  }
  const days = [...html.matchAll(/<td\b[^>]*data-date="[^"]+"[^>]*>/g)]
    .map(([td]) => {
      const attr = (name: string) => td.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1] ?? ''
      return { date: attr('data-date'), level: Number(attr('data-level')), count: counts.get(attr('id')) ?? 0 }
    })
    .sort((a, b) => a.date.localeCompare(b.date))
  let run = 0
  let longestStreak = 0
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0
    longestStreak = Math.max(longestStreak, run)
  }
  return githubSchema.parse({
    total: days.reduce((sum, d) => sum + d.count, 0),
    activeDays: days.filter((d) => d.count > 0).length,
    longestStreak,
    days,
    checked: today(),
  })
}
