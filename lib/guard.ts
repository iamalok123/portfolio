import { createHmac } from 'node:crypto'

// What stands between a public address and the database or the inbox.

export const HOUR = 3_600_000
export const DAY = 24 * HOUR

/**
 * True when the request comes from this site's own pages. Without it, any website could make its
 * visitors send messages from here, each from a different address.
 */
export function fromThisSite(request: Request) {
  const site = request.headers.get('sec-fetch-site')
  if (site) return site === 'same-origin'
  const origin = request.headers.get('origin')
  try { return Boolean(origin) && new URL(origin!).host === request.headers.get('host') } catch { return false }
}

/** Reads JSON, but never more than `max` bytes, whatever the content-length header claims. */
export async function readJson(request: Request, max: number): Promise<{ status: 200; data: unknown } | { status: 400 | 413 | 415 }> {
  if (!/^application\/json\b/i.test(request.headers.get('content-type') ?? '')) return { status: 415 }
  const reader = request.body?.getReader()
  if (!reader) return { status: 400 }
  const parts: Uint8Array[] = []
  let size = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > max) { await reader.cancel(); return { status: 413 } }
    parts.push(value)
  }
  try { return { status: 200, data: JSON.parse(Buffer.concat(parts).toString('utf8')) } } catch { return { status: 400 } }
}

/** One key for one connection. A home gets a whole block of IPv6 addresses, so those share a key. */
export function visitor(request: Request) {
  // Vercel writes this header itself, so a visitor can't choose what is in it.
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (!ip.includes(':') || ip.includes('.')) return ip
  const [head = '', tail] = ip.split('::')
  const start = head ? head.split(':') : []
  const end = tail ? tail.split(':') : []
  const full = tail === undefined ? start : [...start, ...Array<string>(Math.max(0, 8 - start.length - end.length)).fill('0'), ...end]
  return full.slice(0, 4).map((part) => part.replace(/^0+(?=.)/, '').toLowerCase()).join(':')
}

type Row = { _id: string; count: number; expires: Date }
export type Counter = {
  createIndex(key: { expires: 1 }, options: { expireAfterSeconds: number }): Promise<unknown>
  findOneAndUpdate(filter: { _id: string }, update: object, options: { upsert: true; returnDocument: 'after' }): Promise<Row | null>
}

const memory = new Map<string, { count: number; expires: number }>()
let indexed = false

/**
 * How many times `name` has happened in the current window, this one included. Counted in the
 * database, since servers don't share memory. If that fails it counts here instead: weaker, but
 * never unlimited. Addresses are stored scrambled and removed when the window ends.
 */
export async function countUp(store: Counter | null, name: string, window: number, now = Date.now()) {
  const slot = Math.floor(now / window)
  const key = createHmac('sha256', process.env.MONGO_URI ?? 'local').update(`${name}:${slot}`).digest('hex')
  const expires = (slot + 1) * window
  if (store) {
    try {
      if (!indexed) { await store.createIndex({ expires: 1 }, { expireAfterSeconds: 0 }); indexed = true }
      const row = await store.findOneAndUpdate({ _id: key }, { $inc: { count: 1 }, $setOnInsert: { expires: new Date(expires) } }, { upsert: true, returnDocument: 'after' })
      if (row) return row.count
    } catch (error) { console.error('Counting in memory instead:', error instanceof Error ? error.message : error) }
  }
  for (const [k, row] of memory) if (row.expires <= now) memory.delete(k)
  // Full: forget the oldest, never everyone, or a flood could wipe its own limit.
  if (memory.size >= 5_000) memory.delete(memory.keys().next().value!)
  const row = memory.get(key) ?? { count: 0, expires }
  row.count++
  memory.set(key, row)
  return row.count
}

/** Lets the network answer repeat readers for a minute, so a flood of reads never reaches the database. */
export const SHARED = { headers: { 'cache-control': 'public, max-age=0, s-maxage=60' } }
