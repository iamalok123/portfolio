import { existsSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import type { ReactNode } from 'react'
import { youtubeId } from '@/lib/post-format'
import { Zoom } from './zoom'

export const Caption = ({ children }: { children?: ReactNode }) => (children ? <figcaption>{children}</figcaption> : null)

/**
 * A picture, a silent clip or a YouTube video, chosen by its address. The size is read from the
 * file so the text never jumps. A file named like it with "-dark" is used in the dark theme.
 */
export async function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  const video = youtubeId(src)
  if (video) return <figure><iframe className="figure-video" src={`https://www.youtube-nocookie.com/embed/${video}`} title={alt} loading="lazy" allow="fullscreen; picture-in-picture" /><Caption>{caption}</Caption></figure>
  if (src.endsWith('.mp4')) return <figure><video className="figure-frame" src={src} aria-label={alt} controls muted playsInline preload="metadata" /><Caption>{caption}</Caption></figure>
  const disk = (file: string) => path.join(process.cwd(), 'public', file)
  const { width, height } = await sharp(disk(src)).metadata()
  const night = src.replace(/(\.\w+)$/, '-dark$1')
  const pair = existsSync(disk(night))
  const picture = (file: string, show: string) => (
    // eslint-disable-next-line @next/next/no-img-element -- posts bring files that are already the right size
    <img src={file} alt={alt} width={width} height={height} loading="lazy" decoding="async" className={show} />
  )
  return (
    <figure>
      <Zoom label={alt}>{picture(src, pair ? 'dark:hidden' : '')}{pair && picture(night, 'hidden dark:block')}</Zoom>
      <Caption>{caption}</Caption>
    </figure>
  )
}
