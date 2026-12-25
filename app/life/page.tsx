import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLife, languages, lifeNote, movies, outside } from '@/content/life'
import { Posters } from '@/modules/life'
import { PageHead, Section } from '@/ui/section'

export const metadata: Metadata = { title: 'Life', description: lifeNote, alternates: { canonical: '/life' } }

const Chips = ({ items }: { items: string[] }) => <ul className="flex flex-wrap gap-2.5">{items.map((x) => <li key={x} className="rounded-full border border-rule px-4 py-2 text-15">{x}</li>)}</ul>

export default function Life() {
  if (!hasLife) notFound()
  return (
    <div className="column">
      <PageHead title="Life">{lifeNote}</PageHead>
      {movies.length > 0 && <Section title="Films" className="!mt-0"><Posters movies={movies} /></Section>}
      {outside.length > 0 && <Section title="Away from the keyboard"><Chips items={outside} /></Section>}
      {languages.length > 0 && <Section title="Languages"><Chips items={languages} /><p className="mt-4 text-soft">I speak all three well.</p></Section>}
    </div>
  )
}
