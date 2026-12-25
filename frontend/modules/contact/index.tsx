'use client'
import { ArrowUpRight, Check, Copy, LoaderCircle, Mail, MessageCircle, User, type LucideIcon } from 'lucide-react'
import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { formatNumber } from '@/lib/format'
import { MESSAGE_MAX, type ContactErrors } from '@/lib/contact-limits'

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

/** A label, an icon and a box. The box answers to the mouse and the keyboard; the cursor stays the normal one. */
function Field({ name, label, icon: Icon, error, note, children }: { name: string; label: string; icon: LucideIcon; error?: string; note?: ReactNode; children: ReactNode }) {
  return (
    <div>
      <div className="flex items-baseline justify-between"><label htmlFor={name} className="text-15 font-medium">{label} <span className="text-[#d3363b] dark:text-[#ff7a7e]" aria-hidden="true">*</span></label>{note}</div>
      <div className="contact-field"><Icon size={17} aria-hidden="true" />{children}</div>
      {error && <p id={`${name}-error`} className="mt-1.5 text-15 font-medium">{error}</p>}
    </div>
  )
}

/** The email address as one square button beside "Send message". */
function CopyTile({ email }: { email: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle')
  const copy = async () => {
    try { await navigator.clipboard.writeText(email); setState('done') } catch { setState('failed') }
    setTimeout(() => setState('idle'), 2200)
  }
  return (
    <button type="button" onClick={copy} className="contact-copy" title="Copy my email address" aria-label="Copy my email address">
      {state === 'done' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      <span className="contact-tip" data-on={state === 'idle' ? undefined : ''} role="status">{state === 'done' ? 'Email copied' : state === 'failed' ? email : ''}</span>
    </button>
  )
}

export function ContactForm({ email }: { email: string }) {
  const form = useRef<HTMLFormElement>(null)
  const [state, setState] = useState<State>({ phase: 'idle', errors: {} })
  const [length, setLength] = useState(0)

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (state.phase === 'sending') return
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setState({ phase: 'sending', errors: {} })
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) })
      const body = (await res.json().catch(() => ({}))) as { errors?: ContactErrors; message?: string }
      if (res.ok) { setLength(0); return setState({ phase: 'sent', errors: {} }) }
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
      <div role="status" className="contact-done mt-6 rounded-2xl p-6 sm:p-8">
        <p className="display text-28">Got it, thank you.</p>
        <p className="mt-2 text-soft">Your message arrived. I’ll reply to the address you gave.</p>
        <button type="button" className="btn btn-line mt-5" onClick={() => setState({ phase: 'idle', errors: {} })}>Write another</button>
      </div>
    )
  }
  const field = (name: keyof ContactErrors) => ({
    name, id: name, required: true, 'aria-invalid': state.errors[name] ? true : undefined, 'aria-describedby': state.errors[name] ? `${name}-error` : undefined,
  })

  return (
    <form ref={form} onSubmit={send} noValidate className="mt-6 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Name" icon={User} error={state.errors.name}><input {...field('name')} autoComplete="name" placeholder="Your name" /></Field>
        <Field name="email" label="Email" icon={Mail} error={state.errors.email}><input {...field('email')} type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" /></Field>
      </div>
      <Field name="message" label="Message" icon={MessageCircle} error={state.errors.message} note={<span className="nums text-13 text-soft">{formatNumber(length)}/{formatNumber(MESSAGE_MAX)}</span>}>
        <textarea {...field('message')} rows={6} maxLength={MESSAGE_MAX} onChange={(e) => setLength(e.target.value.length)} placeholder="Tell me about your project, idea, or just say hello" />
      </Field>
      <div aria-hidden="true" className="absolute -left-[9999px]"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="flex items-center gap-3">
        <button type="submit" className="contact-send" disabled={state.phase === 'sending'}>
          <span>{state.phase === 'sending' ? 'Sending' : 'Send message'}</span>
          {state.phase === 'sending' ? <LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> : <ArrowUpRight size={18} aria-hidden="true" className="contact-arrow" />}
        </button>
        <CopyTile email={email} />
      </div>
      {state.phase === 'failed' && (
        <p role="alert" className="contact-done rounded-xl px-4 py-3 text-15">
          {state.message ?? 'Your message didn’t go through.'} It’s still in the form. You can also write to <a className="link font-medium" href={`mailto:${email}`}>{email}</a>.
        </p>
      )}
    </form>
  )
}
