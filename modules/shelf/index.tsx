import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import type { Book } from '@/content/books'
import { A } from '@/ui/a'

const marks: Record<Book['cover']['mark'], string> = {
  waves: 'M0 60q15-16 30 0t30 0 30 0 30 0M0 74q15-16 30 0t30 0 30 0 30 0M0 88q15-16 30 0t30 0 30 0 30 0',
  rings: 'M60 74m-34 0a34 34 0 1 0 68 0a34 34 0 1 0-68 0M60 74m-22 0a22 22 0 1 0 44 0a22 22 0 1 0-44 0M60 74m-10 0a10 10 0 1 0 20 0a10 10 0 1 0-20 0',
  grid: 'M24 44h72v60H24zM24 64h72M24 84h72M48 44v60M72 44v60',
  tree: 'M60 48L36 72M60 48l24 24M36 72L24 98M36 72l12 26M84 72L72 98M84 72l12 26',
  bars: 'M26 104V74M43 104V56M60 104V84M77 104V46M94 104V66M18 104h84',
  dots: 'M36 54h.1M60 54h.1M84 54h.1M36 74h.1M60 74h.1M84 74h.1M36 94h.1M60 94h.1M84 94h.1',
  slash: 'M20 104L60 44M44 104L84 44M68 104L104 50',
  sun: 'M60 74m-16 0a16 16 0 1 0 32 0a16 16 0 1 0-32 0M60 46v-8M60 110v-8M88 74h8M24 74h8M80 54l6-6M34 100l6-6M80 94l6 6M34 48l6 6',
}

/** A drawn cover that opens a little when hovered. These are my drawings, not the real jackets. */
export function BookItem({ book }: { book: Book }) {
  const { bg, ink, mark } = book.cover
  return (
    <li className="book-item flex flex-col">
      <div className="book" style={{ '--book': bg, color: ink } as CSSProperties}>
        <div className="book-pages" />
        <div className="book-front">
          <span className="display block text-[1.02rem] leading-[1.12] text-balance">{book.title}</span>
          <svg viewBox="0 0 120 120" aria-hidden="true" className="my-auto w-full"><path d={marks[mark]} fill="none" stroke="currentColor" strokeWidth={mark === 'dots' ? 10 : 2.6} strokeLinecap="round" strokeLinejoin="round" opacity=".88" /></svg>
          <span className="block text-[0.68rem] leading-tight opacity-85">{book.by}</span>
        </div>
      </div>
      <h3 className="mt-4 text-15 leading-snug font-semibold">{book.title}</h3>
      <p className="mt-1 text-13 text-soft">{book.why}</p>
      <p className="mt-1.5 flex flex-wrap gap-x-3 text-13">
        {book.for && <Link className="link inline-block py-1" href={book.for.href}>{book.for.label}</Link>}
        {book.href && <A className="link inline-flex items-center gap-0.5 py-1" href={book.href} aria-label={`Read it: ${book.title}`}>Read it<ArrowUpRight size={12} aria-hidden="true" /></A>}
      </p>
    </li>
  )
}
