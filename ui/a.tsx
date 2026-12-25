import type { ComponentProps } from 'react'
import { SITE } from '@/content/profile'

const NOTE = 'opens in a new tab'
const isOutside = (href = '') => /^https?:\/\//.test(href) && href !== SITE && !href.startsWith(`${SITE}/`)

/** For every link that isn't a page of this site. Other websites open in a new tab; files and email don't. */
export function A({ href, rel, children, 'aria-label': label, ...rest }: ComponentProps<'a'>) {
  if (!href || !isOutside(href)) return <a href={href} rel={rel} aria-label={label} {...rest}>{children}</a>
  return (
    <a href={href} target="_blank" rel={rel ? `${rel} noopener` : 'noopener'} aria-label={label && `${label}, ${NOTE}`} {...rest}>
      {children}{!label && <span className="sr-only print:hidden"> ({NOTE})</span>}
    </a>
  )
}
