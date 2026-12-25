import { getDb } from '@/lib/db'
import { getPost } from '@/lib/posts'

type Context = { params: Promise<{ slug: string }> }

async function views(slug: string, add: number) {
  if (!getPost(slug)) return Response.json({ views: 0 }, { status: 404 })
  const db = await getDb()
  if (!db) return Response.json({ views: 0 })
  try {
    const counts = db.collection<{ _id: string; count: number }>('postviews')
    if (add) await counts.updateOne({ _id: slug }, { $inc: { count: add } }, { upsert: true })
    const [now, before] = await Promise.all([
      counts.findOne({ _id: slug }),
      db.collection('blogs').findOne({ slug }, { projection: { views: 1 } }), // reads counted by the old site
    ])
    return Response.json({ views: (now?.count ?? 0) + (Number(before?.views) || 0) })
  } catch (error) {
    console.error('Views unavailable:', error)
    return Response.json({ views: 0 })
  }
}
export const GET = async (_: Request, { params }: Context) => views((await params).slug, 0)
export const POST = async (_: Request, { params }: Context) => views((await params).slug, 1)
