import { profile, SITE } from '@/content/profile'
import { escapeHtml } from '@/lib/contact'
import { getPosts } from '@/lib/posts'

export const dynamic = 'force-static'
export function GET() {
  const items = getPosts().map((p) => `<item><title>${escapeHtml(p.title)}</title><link>${SITE}/blog/${p.slug}</link><guid>${SITE}/blog/${p.slug}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${escapeHtml(p.summary)}</description></item>`).join('')
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${profile.name}</title><link>${SITE}</link><description>${escapeHtml(profile.description)}</description><language>en</language><atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>`
  return new Response(xml, { headers: { 'content-type': 'application/rss+xml; charset=utf-8' } })
}
