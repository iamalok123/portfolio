import { oldReads, reads } from '@/lib/counts'
import { getDb } from '@/lib/db'
import { countUp, DAY, fromThisSite, SHARED, visitor, type Counter } from '@/lib/guard'
import { getPost } from '@/lib/posts'

type Context = { params: Promise<{ slug: string }> }

/** Reads counted from one connection each day. A few, since a college or an office shares one. */
const EACH = 5

async function views(slug: string, reader?: Request) {
  if (!getPost(slug)) return Response.json({ views: 0 }, { status: 404 })
  const db = await getDb()
  if (!db) return Response.json({ views: 0 })
  try {
    const counts = reads(db)
    if (reader && fromThisSite(reader) && await countUp(db.collection('contactlimits') as unknown as Counter, `read:${slug}:${visitor(reader)}`, DAY) <= EACH) {
      await counts.updateOne({ _id: slug }, { $inc: { count: 1 } }, { upsert: true })
    }
    const [now, before] = await Promise.all([
      counts.findOne({ _id: slug }),
      oldReads(db).findOne({ slug }, { projection: { views: 1 } }), // reads counted by the old site
    ])
    return Response.json({ views: (now?.count ?? 0) + (Number(before?.views) || 0) }, reader ? undefined : SHARED)
  } catch (error) {
    console.error('Views unavailable:', error)
    return Response.json({ views: 0 })
  }
}
export const GET = async (_: Request, { params }: Context) => views((await params).slug)
export const POST = async (request: Request, { params }: Context) => views((await params).slug, request)
