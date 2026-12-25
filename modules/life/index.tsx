import type { Movie } from '@/content/life'

/** Original drawings, painted by scripts/films.mjs. They are not the films' own posters. */
export const Posters = ({ movies }: { movies: Movie[] }) => (
  <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3">
    {movies.map((m, i) => (
      <li key={m.title}>
        <div aria-hidden="true" className="film">
          {/* eslint-disable-next-line @next/next/no-img-element -- already the right size and format */}
          <img src={`/films/${m.art}.webp`} alt="" width={800} height={1200} loading={i < 3 ? 'eager' : 'lazy'} decoding="async" />
          <span className="nums absolute top-3.5 left-4 text-13">{m.year}</span><span className="display absolute inset-x-4 bottom-4 text-20 leading-none text-balance sm:text-28">{m.title}</span>
        </div>
        <h3 className="mt-3 text-15 font-semibold">{m.title}</h3><p className="text-13 text-soft">{m.why}</p>
      </li>
    ))}
  </ul>
)
