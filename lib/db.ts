import dns from 'node:dns'
import { MongoClient, type Db } from 'mongodb'

const store = globalThis as typeof globalThis & { __mongo?: Promise<MongoClient> }

// Some computers run a DNS relay that refuses the lookup Atlas addresses need. Never applies on Vercel.
if (!process.env.VERCEL && dns.getServers().every((s) => /^(127\.|\[?::1)/.test(s))) dns.setServers(['1.1.1.1', '8.8.8.8'])

/** The shared database, or null when it isn't configured or can't be reached. */
export async function getDb(): Promise<Db | null> {
  const uri = process.env.MONGO_URI
  if (!uri) return null
  store.__mongo ??= new MongoClient(uri, { serverSelectionTimeoutMS: 5_000, maxPoolSize: 5 }).connect()
  try {
    return (await store.__mongo).db()
  } catch (error) {
    store.__mongo = undefined
    console.error('Database unavailable:', error instanceof Error ? error.message : error)
    return null
  }
}
