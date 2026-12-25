import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import sharp from 'sharp'

export const size = { width: 1200, height: 630 }
const font = (name: string) => readFile(path.join(process.cwd(), 'assets/fonts', name))

/** Share image: the title on white above a strip of the printed wheel, or of its colours. */
export async function shareImage(title: string, note: string, colour = false) {
  const [serif, sans, art] = await Promise.all([
    font('newsreader-latin-500-normal.woff'),
    font('geist-sans-latin-400-normal.woff'),
    sharp(path.join(process.cwd(), 'public/art', colour ? 'konark-colour.webp' : 'konark-print.png')).extract({ left: 240, top: 150, width: 1200, height: 270 }).png().toBuffer(),
  ])
  return new ImageResponse(
    (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', background: '#fff', color: '#0a0a0a' }}>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center', padding: '0 64px' }}>
          <div style={{ fontFamily: 'Newsreader', fontSize: title.length > 44 ? 60 : title.length > 22 ? 74 : 96, lineHeight: 1.05, letterSpacing: '-0.02em' }}>{title}</div>
          <div style={{ fontFamily: 'Geist', fontSize: 28, marginTop: 20, color: '#5c5c5c' }}>{note}</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src={`data:image/png;base64,${art.toString('base64')}`} width={1200} height={270} />
      </div>
    ),
    { ...size, fonts: [{ name: 'Newsreader', data: serif, weight: 500 }, { name: 'Geist', data: sans, weight: 400 }] },
  )
}
