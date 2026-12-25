// Who the site is about. Change a fact here and every page, the résumé,
// search, share images and structured data follow.
export const SITE = 'https://www.alokhotta.site'

export const profile = {
  name: 'Alok Hotta',
  role: 'Software engineer',
  // The old PDF résumé said alohotta10@gmail.com. If that one is right, change it here only.
  email: 'alokhotta10@gmail.com',
  place: 'Bhubaneswar, India',
  timeZone: 'Asia/Kolkata',
  status: 'Open to internships and freelance work',
  statusShort: 'Open to work',
  headline: 'I build AI products end to end: the model calls, the queues behind them, and the interface on top.',
  /** Shown one at a time beside "I’m a". */
  roles: ['full-stack developer', 'builder of AI products', 'LeetCode Knight', 'final-year CS student'],
  now: 'Right now I’m a Software Engineer Intern at RSPL, finishing my computer science degree.',
  sub: 'Software Engineer Intern at RSPL. Final-year computer science student in Bhubaneswar.',
  description:
    'Alok Hotta is a software engineer in Bhubaneswar, India, building full-stack AI products. Projects, writing and 1,000+ solved algorithm problems.',
  booking: 'https://cal.com/alok-hotta',
  /** Google Analytics, the same property the old site used. */
  analytics: 'G-KPND4GP0D5',
  source: 'https://github.com/iamalok123/portfolio',
} as const

export const links = [
  { id: 'github', label: 'GitHub', handle: 'iamalok123', href: 'https://github.com/iamalok123' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'alok-hotta', href: 'https://www.linkedin.com/in/alok-hotta' },
  { id: 'x', label: 'X', handle: '_alok_h', href: 'https://x.com/_alok_h' },
  { id: 'leetcode', label: 'LeetCode', handle: '_alok_123', href: 'https://leetcode.com/u/_alok_123/' },
  { id: 'gfg', label: 'GeeksforGeeks', handle: 'alokho6azw', href: 'https://www.geeksforgeeks.org/user/alokho6azw/' },
] as const
export type LinkId = (typeof links)[number]['id']
