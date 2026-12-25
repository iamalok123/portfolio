import Link from 'next/link'
import { more, nav } from '@/content/nav'
import { links, profile } from '@/content/profile'
import { CopyEmail } from '@/modules/contact'
import { RisingWorld } from '@/modules/world'
import { SocialIcon } from './brand'
import { A } from './a'

const Row = ({ items }: { items: readonly { href: string; label: string }[] }) => (
  <ul className="flex flex-wrap justify-center gap-x-6 text-15 text-soft sm:gap-x-8">
    {items.map((l) => <li key={l.href}><Link className="inline-block py-2 transition-colors hover:text-ink" href={l.href}>{l.label}</Link></li>)}
  </ul>
)

export function Footer() {
  return (
    <footer className="no-print mt-24 text-center sm:mt-32">
      <div className="column">
        <div data-closing className="pb-14">
          <p className="display text-[clamp(2.5rem,9vw,4rem)] leading-[1.02] text-balance">Have something worth building?</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a className="btn btn-ink" href={`mailto:${profile.email}`}>Email me</a>
            <CopyEmail email={profile.email} />
          </div>
        </div>
        <div className="border-t border-rule pt-8">
          <nav aria-label="All pages" className="grid gap-1"><Row items={nav} /><Row items={more} /></nav>
          <ul className="mt-5 flex justify-center gap-1 sm:gap-2">
            {links.map((l) => <li key={l.id}><A className="grid size-11 place-items-center rounded-[11px] text-soft transition-colors hover:bg-wash hover:text-ink" href={l.href} rel="me" aria-label={l.label} title={l.label}><SocialIcon id={l.id} /></A></li>)}
          </ul>
          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-4 text-13 text-faint">
            <span className="basis-full sm:basis-auto">Made by {profile.name} in {profile.place}.</span>
            {[[profile.source, 'Site source'], ['/rss.xml', 'RSS'], ['/pets/credits.txt', 'Pet credits']].map(([href, label]) => <A key={label} className="inline-block py-1.5 transition-colors hover:text-ink" href={href}>{label}</A>)}
          </p>
        </div>
      </div>
      <RisingWorld />
    </footer>
  )
}
