import { ArrowUpRight, CalendarDays } from 'lucide-react'
import type { Metadata } from 'next'
import { links, profile } from '@/content/profile'
import { ContactForm } from '@/modules/contact'
import { Clock } from '@/modules/live/clock'
import { GlassCard, GlassTile } from '@/modules/contact/glass'
import { SocialIcon } from '@/ui/brand'
import { PageHead } from '@/ui/section'
import { SureImg } from '@/ui/sure-img'
import { A } from '@/ui/a'
import { zone } from '../live-data'

export const metadata: Metadata = { title: 'Contact', description: `Write to ${profile.name}, or book a call.`, alternates: { canonical: '/contact' } }

const art = { width: 1440, height: 560, alt: '', 'aria-hidden': true } as const

export default function Contact() {
  return (
    <div className="column" data-own-closing>
      <PageHead title="Contact">Have something in mind? Let’s talk.</PageHead>
      <hr className="mb-8 border-rule" />
      {/* The print is black and white, and turns to colour behind the glass, as on the home page. */}
      <div className="contact-stage">
        <SureImg src="/art/konark-print.webp" {...art} className="contact-art" />
        <GlassCard art={<SureImg src="/art/konark-colour.webp" {...art} className="contact-art" />}>
          <p className="flex items-center gap-2.5 text-13 font-medium tracking-[0.18em] text-soft uppercase"><span className="size-2 rounded-full bg-live" aria-hidden="true" />{profile.statusShort}</p>
          <h2 className="display mt-3 text-28 sm:text-[2.1rem]">Send me a message</h2>
          <p className="mt-2 max-w-[52ch] text-15 text-soft">Have a project or a role in mind, or just want to say hello? A few lines about it is plenty.</p>
          <ContactForm email={profile.email} />
        </GlassCard>
        <ul className="relative mt-3 flex flex-wrap gap-2 sm:mt-4 sm:gap-2.5" aria-label="Other ways to reach me">
          <li className="min-w-full flex-1 sm:min-w-0"><GlassTile><A href={profile.booking} className="contact-tile group justify-between px-4 text-15 font-medium"><span className="flex items-center gap-2.5"><CalendarDays size={17} aria-hidden="true" />Book a call</span><ArrowUpRight size={16} aria-hidden="true" className="contact-arrow" /></A></GlassTile></li>
          {links.map((l) => <li key={l.id} className="flex-1 sm:flex-none"><GlassTile><A href={l.href} rel="me" aria-label={l.label} title={l.label} className="contact-tile justify-center sm:w-12"><SocialIcon id={l.id} size={18} /></A></GlassTile></li>)}
        </ul>
      </div>
      <section className="mt-14 grid items-center gap-7 sm:grid-cols-[1fr_340px]">
        <div><h2 className="display text-28">What time is it for me?</h2><p className="mt-2 text-soft">My sky, right now. Drag the line to see what hour it will be here when you write or call.</p></div>
        <Clock {...zone} />
      </section>
    </div>
  )
}
