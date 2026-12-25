import type { Movie } from '@/content/life'
import saved from '@/content/posters.json'
import { posterUrl } from '@/lib/posters'
import { A } from '@/ui/a'
import { SureImg } from '@/ui/sure-img'

/** The films' own posters from TMDB. A film without one shows a drawing by scripts/films.mjs, with its title on top. */
export function Posters({ movies }: { movies: Movie[] }) {
  const names: Record<string, string | undefined> = saved.posters
  const posters = movies.map((m) => names[m.art] && posterUrl(names[m.art]!))
  return (
    <>
      <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3">
        {movies.map((m, i) => (
          <li key={m.title}>
            <div aria-hidden="true" className="film">
              <SureImg src={posters[i] ?? `/films/${m.art}.webp`} alt="" width={800} height={1200} loading={i < 3 ? 'eager' : 'lazy'} decoding="async" />
              {!posters[i] && <><span className="nums absolute top-3.5 left-4 text-13">{m.year}</span><span className="display absolute inset-x-4 bottom-4 text-20 leading-none text-balance sm:text-28">{m.title}</span></>}
            </div>
            <h3 className="mt-3 text-15 font-semibold">{m.title}</h3><p className="text-13 text-soft">{m.why}</p>
          </li>
        ))}
      </ul>
      {posters.some(Boolean) && <p className="mt-6 text-13 text-faint">Posters from <A className="link" href="https://www.themoviedb.org">TMDB</A>. This product uses the TMDB API but is not endorsed or certified by TMDB.</p>}
    </>
  )
}
