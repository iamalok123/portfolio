import type { Db } from 'mongodb'
import { getDb } from './db.ts'

type Count = { _id: string; count: number }
export const reads = (db: Db) => db.collection<Count>('postviews')
export const useful = (db: Db) => db.collection<Count>('postuseful')
/** Reads counted by the old site, which had its own list of posts. */
export const oldReads = (db: Db) => db.collection<{ slug: string; views?: number }>('blogs')

/** Reads of every post, most-read first. Null when the database can't be reached. */
export async function allReads(slugs: string[]): Promise<{ slug: string; count: number }[] | null> {
  const db = await getDb()
  if (!db) return null
  try {
    const [now, before] = await Promise.all([
      reads(db).find({ _id: { $in: slugs } }).toArray(),
      oldReads(db).find({ slug: { $in: slugs } }, { projection: { slug: 1, views: 1 } }).toArray(),
    ])
    return slugs
      .map((slug) => ({ slug, count: (now.find((r) => r._id === slug)?.count ?? 0) + (Number(before.find((r) => r.slug === slug)?.views) || 0) }))
      .sort((a, b) => b.count - a.count)
  } catch (error) {
    console.error('Reads unavailable:', error instanceof Error ? error.message : error)
    return null
  }
}
