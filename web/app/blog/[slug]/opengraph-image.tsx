import { getPost, getPosts } from '@/lib/posts'
import { shareImage } from '@/lib/og'
export { size } from '@/lib/og'
export const alt = 'Post title'
export const contentType = 'image/png'
export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }))
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return shareImage(getPost((await params).slug)?.title ?? 'Blog', 'Alok Hotta')
}
