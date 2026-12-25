'use client'
import { BriefcaseBusiness, House, LayoutGrid, Mail, Moon, PenLine, Search, Sun } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef, type PointerEvent, type ReactNode } from 'react'
import { nav } from '@/content/nav'
import { links } from '@/content/profile'
import { calm, openSearch, toggleTheme } from '@/lib/client'
import { SocialIcon } from '@/ui/brand'

const icons: Record<string, ReactNode> = {
  '/': <House />, '/projects': <LayoutGrid />, '/blog': <PenLine />, '/work': <BriefcaseBusiness />, '/contact': <Mail />,
}
const social = links.filter((l) => l.id === 'github' || l.id === 'linkedin' || l.id === 'x')
const Tip = ({ children }: { children: string }) => <span className="dock-tip" aria-hidden="true">{children}</span>

export function Dock() {
  const path = usePathname()
  const bar = useRef<HTMLDivElement>(null)

  // Icons swell towards a mouse pointer. Touch and reduced motion get a still dock.
  const swell = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || calm()) return
    bar.current?.querySelectorAll<HTMLElement>('.dock-item').forEach((el) => {
      const box = el.getBoundingClientRect()
      const near = Math.max(0, 1 - Math.abs(e.clientX - (box.left + box.width / 2)) / 96)
      el.style.setProperty('--swell', (near * near).toFixed(3))
    })
  }
  const settle = () => bar.current?.querySelectorAll<HTMLElement>('.dock-item').forEach((el) => el.style.setProperty('--swell', '0'))

  return (
    <nav aria-label="Main" className="no-print fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-center pointer-events-none">
      <div ref={bar} onPointerMove={swell} onPointerLeave={settle} className="glass dock pointer-events-auto">
        {nav.map(({ href, label }) => {
          const here = href === '/' ? path === '/' : path.startsWith(href)
          return (
            <Link key={href} href={href} aria-label={label} aria-current={here ? 'page' : undefined} className="dock-item">
              <span className="dock-icon">{icons[href]}</span><Tip>{label}</Tip>
            </Link>
          )
        })}
        {/* Phones leave these out so every tile stays easy to tap. They are in the footer too. */}
        <span className="dock-rule dock-wide" aria-hidden="true" />
        {social.map(({ id, label, href }) => (
          <a key={id} href={href} rel="me" aria-label={label} className="dock-item dock-wide">
            <span className="dock-icon"><SocialIcon id={id} size={18} /></span><Tip>{label}</Tip>
          </a>
        ))}
        <span className="dock-rule" aria-hidden="true" />
        <button type="button" className="dock-item" aria-label="Search" aria-keyshortcuts="Control+K Meta+K" onClick={openSearch}>
          <span className="dock-icon"><Search /></span><Tip>Search</Tip>
        </button>
        <button type="button" className="dock-item" aria-label="Switch between light and dark" onClick={(e) => {
          const b = e.currentTarget.getBoundingClientRect()
          toggleTheme({ x: b.left + b.width / 2, y: b.top + b.height / 2 })
        }}>
          <span className="dock-icon"><Moon className="dark:hidden" /><Sun className="hidden dark:block" /></span><Tip>Theme</Tip>
        </button>
      </div>
    </nav>
  )
}
