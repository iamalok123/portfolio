'use client'
import { Check, Copy, LoaderCircle } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import type { ContactErrors } from '@/lib/contact'

export function CopyEmail({ email, className = 'btn btn-line' }: { email: string; className?: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle')
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setState('done') } catch { setState('failed') }
    setTimeout(() => setState('idle'), 2200)
  }
  return (
    <button type="button" onClick={copy} className={className}>
      {state === 'done' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span aria-live="polite">{state === 'done' ? 'Copied' : state === 'failed' ? email : 'Copy email'}</span>
    </button>
  )
}

type State = { phase: 'idle' | 'sending' | 'sent' | 'failed'; errors: ContactErrors; message?: string }
const box = 'mt-1.5 block w-full rounded-xl bg-page px-4 py-3 text-17 shadow-[inset_0_0_0_1px_var(--ink-faint)] transition-shadow focus:shadow-[inset_0_0_0_2px_var(--ink)] focus:outline-none aria-invalid:shadow-[inset_0_0_0_2px_var(--ink)]'

export function ContactForm({ email }: { email: string }) {
  const form = useRef<HTMLFormElement>(null)
  const [state, setState] = useState<State>({ phase: 'idle', errors: {} })

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (state.phase === 'sending') return
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setState({ phase: 'sending', errors: {} })
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) })
      const body = (await res.json().catch(() => ({}))) as { errors?: ContactErrors; message?: string }
      if (res.ok) return setState({ phase: 'sent', errors: {} })
      const errors = body.errors ?? {}
      setState({ phase: Object.keys(errors).length ? 'idle' : 'failed', errors, message: body.message })
      const first = Object.keys(errors)[0]
      if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
    } catch {
      setState({ phase: 'failed', errors: {}, message: 'You seem to be offline.' })
    }
  }

  if (state.phase === 'sent') {
    return (
      <div role="status" className="rounded-[14px] border border-rule p-8">
        <p className="display text-28">Got it, thank you.</p>
        <p className="mt-2 text-soft">Your message arrived. I’ll reply to the address you gave.</p>
        <button type="button" className="btn btn-line mt-5" onClick={() => setState({ phase: 'idle', errors: {} })}>Write another</button>
      </div>
    )
  }
  const field = (name: keyof ContactErrors) => ({
    name, id: name, required: true, 'aria-invalid': state.errors[name] ? true : undefined, 'aria-describedby': state.errors[name] ? `${name}-error` : undefined, className: box,
  })
  const error = (name: keyof ContactErrors) => state.errors[name] && <p id={`${name}-error`} className="mt-1.5 text-15 font-medium">{state.errors[name]}</p>

  return (
    <form ref={form} onSubmit={send} noValidate className="space-y-5">
      <div><label htmlFor="name" className="text-15 font-medium">Name</label><input {...field('name')} autoComplete="name" />{error('name')}</div>
      <div><label htmlFor="email" className="text-15 font-medium">Email</label><input {...field('email')} type="email" inputMode="email" autoComplete="email" />{error('email')}</div>
      <div><label htmlFor="message" className="text-15 font-medium">Message</label><textarea {...field('message')} rows={6} />{error('message')}</div>
      <div aria-hidden="true" className="absolute -left-[9999px]"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button type="submit" className="btn btn-ink" disabled={state.phase === 'sending'}>
        {state.phase === 'sending' && <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />}
        {state.phase === 'sending' ? 'Sending' : 'Send message'}
      </button>
      {state.phase === 'failed' && (
        <p role="alert" className="rounded-xl bg-wash px-4 py-3 text-15">
          {state.message ?? 'Your message didn’t go through.'} It’s still in the form. You can also write to <a className="link font-medium" href={`mailto:${email}`}>{email}</a>.
        </p>
      )}
    </form>
  )
}
