import { getProject, projects } from '@/content/projects'
import { shareImage } from '@/lib/og'
export { size } from '@/lib/og'
export const alt = 'Project title and summary'
export const contentType = 'image/png'
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }))
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug)
  return shareImage(p?.name ?? 'Projects', p?.line ?? 'Alok Hotta')
}
