'use client'
import { useEffect, useRef, type ImgHTMLAttributes } from 'react'

/** An image that asks once more if its first download fails, even if that happened before the page's code ran. */
export function SureImg({ alt, ...props }: ImgHTMLAttributes<HTMLImageElement> & { alt: string }) {
  const ref = useRef<HTMLImageElement>(null)
  useEffect(() => {
    const img = ref.current
    if (!img) return
    let timer = 0
    const again = () => { timer ||= window.setTimeout(() => { img.src = img.getAttribute('src') ?? '' }, 800) }
    if (img.complete && !img.naturalWidth) again()
    img.addEventListener('error', again)
    return () => { clearTimeout(timer); img.removeEventListener('error', again) }
  }, [])
  // eslint-disable-next-line @next/next/no-img-element -- these files are already the right size
  return <img ref={ref} alt={alt} {...props} />
}
