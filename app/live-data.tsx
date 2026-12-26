import { profile } from '@/content/profile'
import { projects } from '@/content/projects'
import { getStats } from '@/lib/stats'
import { Sheet } from '@/modules/covers/sheet'
import type { LiveData } from '@/modules/live'

export const projectCards = () => projects.map((p) => ({ href: `/projects/${p.slug}`, title: p.name, line: p.line, art: <Sheet slug={p.slug} /> }))
export const zone = { zone: profile.timeZone, place: profile.place.split(',')[0]! }
/** What the small lab components need from the rest of the site. */
export const liveData = async ({ cards = true } = {}): Promise<LiveData> => ({ history: (await getStats()).leetcode.history, cards: cards ? projectCards() : [], ...zone })
