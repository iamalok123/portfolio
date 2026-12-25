// Official film posters from TMDB (themoviedb.org), shown from its own image server and never copied here.
import { z } from 'zod'

const filmSchema = z.object({ title: z.string(), release_date: z.string(), poster_path: z.string().regex(/^\/[\w-]+\.(jpg|png|webp)$/) })
type Film = { title: string; year: number; tmdb: number }

/** The poster's address, or nothing if this isn't the film we asked for or it has no poster. */
export function posterFrom(film: Film, answer: unknown) {
  const got = filmSchema.safeParse(answer)
  if (!got.success || got.data.title !== film.title || !got.data.release_date.startsWith(String(film.year))) return undefined
  return `https://image.tmdb.org/t/p/w780${got.data.poster_path}`
}

/** One address for each film, in order. Empty places, and every place without TMDB_TOKEN, use the drawn poster. */
export async function getPosters(films: Film[]): Promise<(string | undefined)[]> {
  const token = process.env.TMDB_TOKEN
  if (!token) return films.map(() => undefined)
  return Promise.all(films.map(async (film) => {
    try {
      const r = await fetch(`https://api.themoviedb.org/3/movie/${film.tmdb}?language=en-US`, { headers: { Authorization: `Bearer ${token}` }, next: { revalidate: 86_400 }, signal: AbortSignal.timeout(9_000) } as RequestInit)
      if (!r.ok) throw new Error(`status ${r.status}`)
      return posterFrom(film, await r.json())
    } catch (e) {
      console.warn(`No TMDB poster for ${film.title}, using the drawn one:`, String(e).slice(0, 120))
      return undefined
    }
  }))
}
