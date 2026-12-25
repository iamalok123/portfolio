'use client'
import { X } from 'lucide-react'
import { useRef, type ReactNode } from 'react'

/** A picture that opens large. Click anywhere, or press Escape, to go back. */
export function Zoom({ label, children }: { label: string; children: ReactNode }) {
  const box = useRef<HTMLDialogElement>(null)
  return (
    <>
      <button type="button" className="zoom" aria-label={`Open larger: ${label}`} onClick={() => box.current?.showModal()}>{children}</button>
      <dialog ref={box} className="zoomed" aria-label={label} onClick={() => box.current?.close()}>
        <button type="button" aria-label="Close" className="glass zoom-close"><X size={18} aria-hidden="true" /></button>
        {children}
      </dialog>
    </>
  )
}
