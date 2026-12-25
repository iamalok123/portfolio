import { cache } from 'react'
import saved from '@/content/stats.json'
import { fetchGitHub, fetchLeetCode, githubSchema, leetcodeSchema } from './fetch-stats.ts'

const savedLeetCode = leetcodeSchema.parse(saved.leetcode)
const savedGitHub = githubSchema.parse(saved.github)

/** Today's numbers, or the saved copy with its own date when a site is unreachable. */
export const getStats = cache(async () => {
  const [leetcode, github] = await Promise.all([
    fetchLeetCode().catch((e) => (console.warn('LeetCode unavailable, using saved numbers:', String(e).slice(0, 120)), savedLeetCode)),
    fetchGitHub().catch((e) => (console.warn('GitHub unavailable, using saved numbers:', String(e).slice(0, 120)), savedGitHub)),
  ])
  return { leetcode, github, gfg: saved.gfg }
})
