import type { MetadataRoute } from 'next'
import { more, nav } from '@/content/nav'
import { SITE } from '@/content/profile'
import { projects } from '@/content/projects'
import { getPosts } from '@/lib/posts'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[...nav, ...more].map((p) => ({ url: `${SITE}${p.href === '/' ? '' : p.href}` })),
    ...projects.map((p) => ({ url: `${SITE}/projects/${p.slug}` })),
    ...getPosts().map((p) => ({ url: `${SITE}/blog/${p.slug}`, lastModified: p.updated ?? p.date })),
  ]
}
