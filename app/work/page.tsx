import { Briefcase, GraduationCap, Layers, Trophy } from 'lucide-react'
import type { Metadata } from 'next'
import { education, hackathons, jobs } from '@/content/work'
import { Stack } from '@/modules/stack'
import { RoleRow } from '@/ui/role-row'
import { PageHead, Section } from '@/ui/section'

export const metadata: Metadata = { title: 'Work', description: 'Jobs, client work, hackathons and education.', alternates: { canonical: '/work' } }

export default function Work() {
  return (
    <div className="column">
      <PageHead title="Work">Jobs, client work, hackathons and a degree in progress.</PageHead>
      <Section title="Experience" icon={Briefcase} className="!mt-0">{jobs.map((r) => <RoleRow key={r.org} role={r} open />)}</Section>
      <Section title="Hackathons" icon={Trophy}>{hackathons.map((r) => <RoleRow key={r.org} role={r} open />)}</Section>
      <Section title="Education" icon={GraduationCap}><RoleRow role={education} open /></Section>
      <Section title="What I work with" icon={Layers}>
        <Stack />
      </Section>
    </div>
  )
}
