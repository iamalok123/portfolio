import type { Words } from '@/content/words'

/** Notes on paper, each from a real person. */
export const KindWords = ({ items }: { items: Words[] }) => (
  <ul className="grid gap-4 sm:grid-cols-2">
    {items.map((w) => (
      <li key={w.name} className="flex flex-col justify-between gap-5 rounded-[14px] border border-rule bg-paper p-6 text-black">
        <blockquote className="display text-20 leading-snug">“{w.text}”</blockquote>
        <p className="text-15"><span className="block font-semibold">{w.href ? <a className="link" href={w.href}>{w.name}</a> : w.name}</span><span className="text-black/65">{w.role}</span></p>
      </li>
    ))}
  </ul>
)
