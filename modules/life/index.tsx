import type { Movie } from '@/content/life'

/** Black or white words, whichever is easier to read on the colour. */
const inkOn = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => { const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255; return c <= 0.04 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }) as [number, number, number]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? '#000' : '#fff'
}

/** Posters drawn from the title alone. They are mine, not the films’ own. */
export const Posters = ({ movies }: { movies: Movie[] }) => (
  <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3">
    {movies.map((m) => (
      <li key={m.title}>
        <div aria-hidden="true" className="relative flex aspect-[2/3] flex-col justify-between overflow-hidden rounded-lg p-4" style={{ background: m.colour, color: inkOn(m.colour) }}>
          <svg viewBox="0 0 100 150" preserveAspectRatio="none" className="absolute inset-0 size-full opacity-20"><path d="M0 104 100 46V150H0Z" fill="currentColor" /></svg>
          <span className="nums relative text-13">{m.year}</span><span className="display relative text-20 leading-none sm:text-28 [overflow-wrap:anywhere]">{m.title}</span>
        </div>
        <h3 className="mt-3 text-15 font-semibold">{m.title}</h3><p className="text-13 text-soft">{m.why}</p>
      </li>
    ))}
  </ul>
)
