import type { Metadata } from 'next'
import { shelves } from '@/content/books'
import { BookItem } from '@/modules/shelf'
import { PageHead } from '@/ui/section'

const about = 'What I have read, what is next, and books matched to the things I build.'
export const metadata: Metadata = { title: 'Books', description: about, alternates: { canonical: '/books' } }

export default function Books() {
  return (
    <div className="column">
      <PageHead title="Books">{about}</PageHead>
      {shelves.map((s) => (
        <section key={s.name} className="grid gap-x-8 gap-y-6 border-t border-rule py-10 sm:grid-cols-[190px_1fr]">
          <div><h2 className="display text-28 leading-tight">{s.name}</h2><p className="mt-2 text-15 text-soft">{s.note}</p></div>
          <ul className="step-back grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">{s.books.map((b) => <BookItem key={b.title} book={b} />)}</ul>
        </section>
      ))}
    </div>
  )
}
