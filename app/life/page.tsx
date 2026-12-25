import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { hasLife, languages, lifeNote, movies, outside } from '@/content/life'
import { Posters } from '@/modules/life'
import { PageHead, Section } from '@/ui/section'

export const metadata: Metadata = { title: 'Life', description: lifeNote, alternates: { canonical: '/life' } }

const Rows = ({ items }: { items: [string, string][] }) => <dl className="border-b border-rule">{items.map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-x-6 border-t border-rule py-4"><dt className="font-semibold">{k}</dt><dd className="text-soft">{v}</dd></div>)}</dl>

export default function Life() {
  if (!hasLife) notFound()
  return (
    <div className="column">
      <PageHead title="Life">{lifeNote}</PageHead>
      {movies.length > 0 && <Section title="Films" className="!mt-0"><Posters movies={movies} /></Section>}
      {outside.length > 0 && <Section title="Away from the keyboard"><Rows items={outside.map((o) => [o.name, o.text])} /></Section>}
      {languages.length > 0 && <Section title="Languages"><Rows items={languages.map((l) => [l.name, l.level])} /></Section>}
    </div>
  )
}
