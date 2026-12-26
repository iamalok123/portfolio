import type { Metadata } from 'next'
import Link from 'next/link'
import { Keys } from '@/modules/live/keys'
import { PauseButton } from '@/ui/pause-button'
import { SearchButton } from '@/ui/search-button'

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } }

export default function NotFound() {
  return (
    <div className="column pt-24 sm:pt-36">
      <h1 className="display text-40 sm:text-[3.5rem] sm:leading-none">There’s no page here.</h1>
      <p className="mt-4 max-w-[52ch] text-20 text-soft">The address may be old or mistyped. Search, or try one of these.</p>
      <div className="mt-7 flex flex-wrap gap-3"><SearchButton /><Link className="btn btn-line" href="/projects">Projects</Link><Link className="btn btn-line" href="/blog">Blog</Link><Link className="btn btn-line" href="/">Home</Link></div>
      <section aria-label="Search shortcut" className="mt-14 max-w-[372px]"><Keys /><div className="mt-3 flex justify-end"><PauseButton /></div></section>
    </div>
  )
}
