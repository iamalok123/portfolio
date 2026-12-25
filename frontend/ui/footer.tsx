import Link from 'next/link'
import { more, nav } from '@/content/nav'
import { links, profile } from '@/content/profile'
import { CopyEmail } from '@/modules/contact'
import { SocialIcon } from './brand'

export function Footer() {
  return (
    <footer className="column no-print mt-24 pb-32 sm:mt-32">
      <div data-closing>
      <p className="display text-[clamp(2.5rem,9vw,4rem)] leading-[1.02] text-balance">Have something worth building?</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a className="btn btn-ink" href={`mailto:${profile.email}`}>Email me</a>
        <CopyEmail email={profile.email} />
      </div>
      </div>
      <div className="mt-14 grid gap-9 border-t border-rule pt-8 sm:grid-cols-[1fr_auto]">
        <nav aria-label="All pages"><p className="mb-2 text-15 font-semibold">Pages</p>
          <ul className="grid grid-cols-3 gap-x-6 text-15 text-soft sm:max-w-sm">{[...nav, ...more].map((l) => <li key={l.href}><Link className="inline-block py-1.5 hover:text-ink" href={l.href}>{l.label}</Link></li>)}</ul>
        </nav>
        <div><p className="mb-3 text-15 font-semibold">Elsewhere</p>
          <ul className="flex gap-2">{links.map((l) => <li key={l.id}><a className="grid size-11 place-items-center rounded-[11px] border border-rule text-soft transition-colors hover:bg-wash hover:text-ink" href={l.href} rel="me" aria-label={l.label} title={l.label}><SocialIcon id={l.id} /></a></li>)}</ul>
          <p className="mt-3 flex gap-5 text-15 text-soft"><a className="inline-block py-1.5 hover:text-ink" href={profile.source}>Site source</a><a className="inline-block py-1.5 hover:text-ink" href="/rss.xml">RSS</a><a className="inline-block py-1.5 hover:text-ink" href="/pets/credits.txt">Pet credits</a></p>
        </div>
      </div>
      <p className="mt-8 text-13 text-faint">Made by {profile.name} in {profile.place}.</p>
    </footer>
  )
}
