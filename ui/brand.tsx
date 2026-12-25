import { createElement } from 'react'
import { Box, Code, Database, Radio, ShieldCheck, TextSearch, Workflow, Wrench, type LucideIcon } from 'lucide-react'
import { siBetterauth, siNginx, siRedis, siStripe, siClerk, siCloudflare, siCloudinary, siCplusplus, siDocker, siExpress, siFastapi, siFramer, siGeeksforgeeks, siGit, siGithub, siGmail, siGooglegemini, siJavascript, siLeetcode, siMongodb, siNextdotjs, siNodedotjs, siPostgresql, siPrisma, siPython, siReact, siSocketdotio, siSupabase, siTailwindcss, siTypescript, siVercel, siVite, siX, siZod, type SimpleIcon } from 'simple-icons'
import type { LinkId } from '@/content/profile'

const linkedin = 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z'
const social: Record<LinkId, string> = { github: siGithub.path, linkedin, x: siX.path, leetcode: siLeetcode.path, gfg: siGeeksforgeeks.path }

export const SocialIcon = ({ id, size = 18 }: { id: LinkId; size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true"><path d={social[id]} /></svg>
)

const tools: Record<string, SimpleIcon> = {
  TypeScript: siTypescript, JavaScript: siJavascript, 'C++': siCplusplus, Python: siPython, React: siReact, 'Next.js': siNextdotjs, 'Tailwind CSS': siTailwindcss, Vite: siVite, 'Framer Motion': siFramer,
  'Node.js': siNodedotjs, Express: siExpress, FastAPI: siFastapi, MongoDB: siMongodb, PostgreSQL: siPostgresql, Supabase: siSupabase, Prisma: siPrisma, Gemini: siGooglegemini, Zod: siZod, Clerk: siClerk,
  Redis: siRedis, Nginx: siNginx, Stripe: siStripe, 'Better Auth': siBetterauth, 'Socket.io': siSocketdotio, 'Cloudflare Workers AI': siCloudflare, 'Gmail API': siGmail, Git: siGit, GitHub: siGithub, Docker: siDocker, Vercel: siVercel, Cloudinary: siCloudinary,
}
// Things without a logo of their own get a plain icon.
const plain: Record<string, LucideIcon> = { SQL: Database, Inngest: Workflow, Retrieval: TextSearch, 'Tool calling': Wrench, Streaming: Radio, E2B: Box, Arcjet: ShieldCheck }
/** "Next.js 16" and "MongoDB Atlas" are still Next.js and MongoDB. */
const find = <T,>(list: Record<string, T>, name: string) => list[name] ?? Object.entries(list).find(([k]) => name.startsWith(`${k} `))?.[1]
/** Black logos would vanish on the dark page, so those use the text colour. */
const isDark = (hex: string) => [0, 2, 4].every((i) => Number.parseInt(hex.slice(i, i + 2), 16) < 0x50)

export function ToolIcon({ name, size = 18 }: { name: string; size?: number }) {
  const logo = find(tools, name)
  if (logo) return <svg viewBox="0 0 24 24" width={size} height={size} fill={isDark(logo.hex) ? 'currentColor' : `#${logo.hex}`} aria-hidden="true" className="shrink-0"><path d={logo.path} /></svg>
  return createElement(find(plain, name) ?? Code, { size, 'aria-hidden': true, className: 'shrink-0' })
}
/** A row of small logos. The names are there for screen readers and on hover. */
export const ToolRow = ({ names, size = 17 }: { names: readonly string[]; size?: number }) => (
  <ul className="flex flex-wrap items-center gap-2.5 text-ink" aria-label="Built with">{names.map((n) => <li key={n} title={n}><ToolIcon name={n} size={size} /><span className="sr-only">{n}</span></li>)}</ul>
)
