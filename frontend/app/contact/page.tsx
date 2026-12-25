import { CalendarDays } from 'lucide-react'
import type { Metadata } from 'next'
import { links, profile } from '@/content/profile'
import { ContactForm, CopyEmail } from '@/modules/contact'
import { SocialIcon } from '@/ui/brand'
import { PageHead } from '@/ui/section'

export const metadata: Metadata = { title: 'Contact', description: `Write to ${profile.name}, or book a call.`, alternates: { canonical: '/contact' } }

export default function Contact() {
  return (
    <div className="column" data-own-closing>
      <PageHead title="Contact">{profile.status}. A few lines about what you’re building is plenty.</PageHead>
      <div className="grid gap-12 sm:grid-cols-[1fr_200px]">
        <ContactForm email={profile.email} />
        <aside className="space-y-7 text-15">
          <div><h2 className="font-semibold">Email</h2><p className="mt-1 [overflow-wrap:anywhere]"><a className="link" href={`mailto:${profile.email}`}>{profile.email}</a></p><CopyEmail email={profile.email} className="btn btn-line mt-3" /></div>
          <div><h2 className="font-semibold">Talk</h2><p className="mt-1 text-soft">Pick a time that suits you.</p><a className="btn btn-line mt-3" href={profile.booking}><CalendarDays size={16} aria-hidden="true" />Book a call</a></div>
          <div><h2 className="font-semibold">Elsewhere</h2><ul className="mt-1">{links.map((l) => <li key={l.id}><a href={l.href} rel="me" className="flex min-h-9 items-center gap-2.5 text-soft hover:text-ink"><SocialIcon id={l.id} size={15} />{l.label}</a></li>)}</ul></div>
        </aside>
      </div>
    </div>
  )
}
