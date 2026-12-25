// Looks up each film's poster on TMDB and saves its name in content/posters.json: npm run posters
// Needs TMDB_API_READ_ACCESS_TOKEN in .env. The site itself never needs it. Run it after adding a film,
// and every few months, because TMDB asks for nothing to be kept longer than six.
import { writeFileSync } from 'node:fs'
import { movies } from '../content/life.ts'
import { posterFrom, posterUrl } from '../lib/posters.ts'

const token = process.env.TMDB_API_READ_ACCESS_TOKEN
if (!token) { console.error('TMDB_API_READ_ACCESS_TOKEN is not in .env'); process.exit(1) }
const found: Record<string, string> = {}
for (const film of movies) {
  const r = await fetch(`https://api.themoviedb.org/3/movie/${film.tmdb}?language=en-US`, { headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(15_000) })
  if (!r.ok) throw new Error(`${film.title}: TMDB answered ${r.status}. Nothing was changed.`)
  const path = posterFrom(film, await r.json())
  const ok = path && (await fetch(posterUrl(path), { method: 'HEAD', signal: AbortSignal.timeout(15_000) })).ok
  if (ok) found[film.art] = path
  console.log(ok ? 'poster ' : 'MISSING', film.title)
}
writeFileSync('content/posters.json', `${JSON.stringify({ checked: new Date().toISOString().slice(0, 10), posters: found }, null, 2)}\n`)
