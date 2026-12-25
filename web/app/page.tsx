import { BookOpen, Briefcase, ChartNoAxesColumn, FlaskConical, FolderOpen, Layers, PenLine, Sparkles, Trophy, FileText } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { lab } from '@/content/lab'
import { more } from '@/content/nav'
import { links, profile } from '@/content/profile'
import { projects } from '@/content/projects'
import { jobs } from '@/content/work'
import { getPosts } from '@/lib/posts'
import { getStats } from '@/lib/stats'
import { Activity } from '@/modules/activity'
import { Carousel } from '@/modules/carousel'
import { Cover } from '@/modules/covers'
import { ProjectCard } from '@/modules/covers/card'
import { Sheet } from '@/modules/covers/sheet'
import { minis } from '@/modules/demos'
import { LocalTime, Roles } from '@/modules/intro'
import { Lens } from '@/modules/lens'
import { Proof } from '@/modules/proof'
import { Stack } from '@/modules/stack'
import { SocialIcon } from '@/ui/brand'
import { Peek } from '@/ui/peek'
import { PostRow } from '@/ui/post-row'
import { RoleRow } from '@/ui/role-row'
import { Section } from '@/ui/section'

export const revalidate = 86400
export const metadata: Metadata = { alternates: { canonical: '/' } }

const icons = { '/lab': FlaskConical, '/dsa': Trophy, '/books': BookOpen, '/resume': FileText }

function LabCard({ item }: { item: (typeof lab)[number] }) {
  const Mini = item.kind in minis ? minis[item.kind as keyof typeof minis] : null
  const project = projects.find((p) => p.slug === item.project)
  return (
    <li>
      <Link href={`/lab#${item.id}`} className="group block">
        <span className="stage">
          {Mini ? <Mini /> : project ? <span className="is-live block w-full"><Cover slug={project.slug} pop={project.pop} /></span> : (
            // eslint-disable-next-line @next/next/no-img-element
            <span className="relative block size-44 overflow-hidden rounded-full shadow-xl"><img src="/art/konark-colour.webp" alt="" loading="lazy" className="absolute top-1/2 left-1/2 h-56 max-w-none -translate-x-[70%] -translate-y-1/2" /></span>
          )}
        </span>
        <span className="mt-3 block font-semibold">{item.title}</span><span className="block text-15 text-soft">{item.text}</span>
      </Link>
    </li>
  )
}

export default async function Home() {
  const stats = await getStats()
  const posts = getPosts().slice(0, 4)
  return (
    <div className="column pt-3 sm:pt-5">
      <div className="relative">
        <Lens className="h-[210px] sm:h-[270px]" />
        <p aria-hidden="true" className="hand absolute top-24 -right-4 hidden translate-x-full -rotate-6 text-[1.6rem] leading-none text-soft lg:block">move the glass<svg viewBox="0 0 70 40" className="mt-1 -ml-4 w-14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M64 4C58 26 34 36 8 28M18 20L7 28l11 8" /></svg></p>
      </div>
      <div className="relative flex items-end justify-between px-1 sm:px-5">
        <Image src="/alok.webp" width={240} height={240} preload alt="Alok Hotta" className="-mt-12 size-24 rounded-full border-4 border-page bg-black object-cover sm:-mt-14 sm:size-28" />
        <p className="flex min-h-9 items-center gap-2 rounded-full border border-rule px-3.5 text-13 text-soft sm:text-15"><span className="size-2 rounded-full bg-live shadow-[0_0_0_3px_color-mix(in_srgb,var(--live)_22%,transparent)]" aria-hidden="true" /><span className="sm:hidden">{profile.statusShort}</span><span className="max-sm:hidden">{profile.status}</span></p>
      </div>

      <header className="mt-5">
        <h1 className="display text-40">{profile.name}</h1>
        <p className="mt-2 text-20 text-soft">I’m a <Roles roles={profile.roles} /></p>
        <p className="mt-4 max-w-[58ch]">{profile.headline} {profile.now}</p>
        <p className="mt-2 text-15 text-soft">{profile.place}<LocalTime zone={profile.timeZone} /></p>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
          <a href={`mailto:${profile.email}`} className="btn btn-ink">Email me</a>
          <Link href="/resume" className="btn btn-line">Résumé</Link>
          <ul className="flex sm:ml-auto">
            {links.map((l) => <li key={l.id}><a href={l.href} aria-label={l.label} title={l.label} rel="me" className="grid size-11 place-items-center rounded-full text-soft transition-colors hover:bg-wash hover:text-ink"><SocialIcon id={l.id} /></a></li>)}
          </ul>
        </div>
      </header>

      <div className="mt-7"><Proof {...stats} /></div>

      <Section title="Experience" icon={Briefcase} more={{ href: '/work', label: 'All work' }}>
        <div className="border-b border-rule">{jobs.map((j) => <RoleRow key={j.org} role={j} />)}</div>
      </Section>
      <Section title="Projects" icon={FolderOpen} more={{ href: '/projects', label: 'All projects' }}>
        <ul className="grid gap-4 sm:grid-cols-2">{projects.slice(0, 4).map((p) => <ProjectCard key={p.slug} project={p} />)}</ul>
      </Section>
      <Section title="Lab" icon={FlaskConical}>
        <p className="-mt-2 mb-5 text-soft">Small working pieces of my projects. These are really running.</p>
        <Carousel label="Lab demos" foot={<Link href="/lab" className="btn btn-line">Open the lab</Link>}>{lab.map((x) => <LabCard key={x.id} item={x} />)}</Carousel>
      </Section>
      <Section title="Stack" icon={Layers}><Stack /></Section>
      <Section title="Activity" icon={ChartNoAxesColumn}><Activity data={stats.github} /></Section>
      <Section title="Blog" icon={PenLine} more={{ href: '/blog', label: 'All posts' }}>
        <Peek items={Object.fromEntries(posts.map((p) => [p.slug, <Sheet key={p.slug} slug={p.slug} />]))}><ul className="step-back -my-2">{posts.map((p) => <PostRow key={p.slug} post={p} tags={false} />)}</ul></Peek>
      </Section>
      <Section title="More to explore" icon={Sparkles}>
        <ul className="grid gap-3 sm:grid-cols-2">
          {more.map((m) => { const Icon = icons[m.href]; return <li key={m.href}><Link href={m.href} className="card flex h-full items-start gap-4 !p-5"><Icon size={20} strokeWidth={1.7} aria-hidden="true" className="mt-0.5 shrink-0" /><span><span className="block font-semibold">{m.label}</span><span className="block text-15 text-soft">{m.note}</span></span></Link></li> })}
        </ul>
      </Section>
    </div>
  )
}
