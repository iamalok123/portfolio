// Saves a fresh copy of the public numbers to content/stats.json.
// The site refreshes them itself once a day; this file is the fallback when
// LeetCode or GitHub can't be reached.
import { writeFile, readFile } from 'node:fs/promises'
import { fetchGitHub, fetchLeetCode } from '../lib/fetch-stats.ts'

const file = new URL('../content/stats.json', import.meta.url)
const saved = await readFile(file, 'utf8').then(JSON.parse).catch(() => ({}))
const [leetcode, github] = await Promise.allSettled([fetchLeetCode(), fetchGitHub()])

const next = {
  leetcode: leetcode.status === 'fulfilled' ? leetcode.value : saved.leetcode,
  github: github.status === 'fulfilled' ? github.value : saved.github,
  // GeeksforGeeks has no public API: update these by hand, with the date.
  gfg: saved.gfg ?? { solved: 1005, score: 2523, instituteRank: 1, longestStreak: 90, checked: '2026-12-25' },
}
await writeFile(file, JSON.stringify(next, null, 1))
console.log('LeetCode', leetcode.status, next.leetcode?.solved, next.leetcode?.rating, next.leetcode?.history?.length, 'topics', next.leetcode?.topics?.length)
console.log('GitHub', github.status, next.github?.total, next.github?.activeDays, next.github?.days?.length)
for (const r of [leetcode, github]) if (r.status === 'rejected') console.error(r.reason)
