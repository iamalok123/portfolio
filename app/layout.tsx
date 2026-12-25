import type { Metadata, Viewport } from 'next'
import { Caveat, Geist, Geist_Mono, Newsreader } from 'next/font/google'
import Script from 'next/script'
import type { ReactNode } from 'react'
import { more } from '@/content/nav'
import { projects } from '@/content/projects'
import { links, profile, SITE } from '@/content/profile'
import { Dock } from '@/modules/dock'
import { PaletteHost } from '@/modules/palette'
import { Pet } from '@/modules/pet'
import { Quote } from '@/modules/quote'
import { Warm } from '@/modules/warm'
import { Footer } from '@/ui/footer'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' })
const newsreader = Newsreader({ subsets: ['latin'], variable: '--font-newsreader', display: 'swap', axes: ['opsz'] })
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap', preload: false })

const hand = Caveat({ subsets: ['latin'], variable: '--font-caveat', display: 'swap', weight: '500', preload: false })

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: `${profile.name}, ${profile.role.toLowerCase()}`, template: `%s · ${profile.name}` },
  description: profile.description,
  authors: [{ name: profile.name, url: SITE }],
  alternates: { types: { 'application/rss+xml': '/rss.xml' } },
  openGraph: { siteName: profile.name, type: 'website', locale: 'en_IN' },
  twitter: { card: 'summary_large_image', creator: '@_alok_h' },
}
export const viewport: Viewport = { themeColor: '#ffffff', viewportFit: 'cover' }

// Runs before the first paint so the page never flashes the wrong theme.
const theme = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');document.querySelector('meta[name="theme-color"]')?.setAttribute('content','#000000')}}catch(e){}`

const person = {
  '@context': 'https://schema.org', '@type': 'Person', name: profile.name, url: SITE, jobTitle: 'Software Engineer Intern',
  description: profile.description, sameAs: links.map((l) => l.href), address: { '@type': 'PostalAddress', addressLocality: 'Bhubaneswar', addressCountry: 'IN' },
}

// Most likely to be opened next, first.
const soon = [...projects.map((p) => `/projects/${p.slug}`), ...more.map((m) => m.href)]

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${newsreader.variable} ${mono.variable} ${hand.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />
        <a href="#main" className="no-print fixed top-3 left-3 z-50 -translate-y-20 rounded-full bg-ink px-4 py-2 text-15 text-page focus:translate-y-0">Skip to content</a>
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Quote />
        <Footer />
        <div aria-hidden="true" className="fade-edge no-print" />
        <Dock />
        <Pet />
        <PaletteHost />
        <Warm pages={soon} />
        {process.env.VERCEL_ENV === 'production' && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${profile.analytics}`} strategy="lazyOnload" />
            <Script id="analytics" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${profile.analytics}');`}</Script>
          </>
        )}
      </body>
    </html>
  )
}
