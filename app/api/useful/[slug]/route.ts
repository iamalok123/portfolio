import { useful } from '@/lib/counts'
import { getDb } from '@/lib/db'
import { countUp, DAY, fromThisSite, SHARED, visitor, type Counter } from '@/lib/guard'
import { getPost } from '@/lib/posts'

type Context = { params: Promise<{ slug: string }> }

/** Taps counted from one connection each day. A few, since a college or an office shares one. */
const EACH = 3

/** `useful` is null when it can't be counted, and the button stays hidden. */
async function answer(slug: string, reader?: Request) {
  if (!getPost(slug)) return Response.json({ useful: null }, { status: 404 })
  if (reader && !fromThisSite(reader)) return Response.json({ useful: null }, { status: 403 })
  const db = await getDb()
  if (!db) return Response.json({ useful: null })
  try {
    if (reader && await countUp(db.collection('contactlimits') as unknown as Counter, `useful:${slug}:${visitor(reader)}`, DAY) <= EACH) {
      await useful(db).updateOne({ _id: slug }, { $inc: { count: 1 } }, { upsert: true })
    }
    return Response.json({ useful: (await useful(db).findOne({ _id: slug }))?.count ?? 0 }, reader ? undefined : SHARED)
  } catch (error) {
    console.error('Useful count unavailable:', error instanceof Error ? error.message : error)
    return Response.json({ useful: null })
  }
}
export const GET = async (_: Request, { params }: Context) => answer((await params).slug)
export const POST = async (request: Request, { params }: Context) => answer((await params).slug, request)
