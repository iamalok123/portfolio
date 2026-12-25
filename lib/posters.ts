// Official film posters from TMDB (themoviedb.org), shown from its own image server and never copied here.
import { z } from 'zod'

const filmSchema = z.object({ title: z.string(), release_date: z.string(), poster_path: z.string().regex(/^\/[\w-]+\.(jpg|png|webp)$/) })

/** TMDB's name for the poster, or nothing if this isn't the film we asked for or it has no poster. */
export function posterFrom(film: { title: string; year: number }, answer: unknown) {
  const got = filmSchema.safeParse(answer)
  if (!got.success || got.data.title !== film.title || !got.data.release_date.startsWith(String(film.year))) return undefined
  return got.data.poster_path
}
/** 780 pixels wide: sharp on every screen the page is shown on. */
export const posterUrl = (path: string) => `https://image.tmdb.org/t/p/w780${path}`
