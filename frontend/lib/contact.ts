import { z } from 'zod'
import { MESSAGE_MAX, type ContactErrors } from './contact-limits.ts'

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(80, 'Please use a shorter name.'),
  email: z.string().trim().toLowerCase().max(200).pipe(z.email('That email address doesn’t look right.')),
  message: z.string().trim().min(20, 'Please write at least 20 characters.').max(MESSAGE_MAX, 'Please keep it under 4,000 characters.'),
  /** Hidden from people. Only bots fill it in. */
  website: z.string().max(200).optional(),
})
export type ContactInput = z.infer<typeof contactSchema>
export type { ContactErrors }

export function fieldErrors(error: z.ZodError): ContactErrors {
  const out: ContactErrors = {}
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof ContactErrors
    out[key] ??= issue.message
  }
  return out
}

const ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ENTITIES[c] ?? c)
/** Header values must stay on one line. */
export const oneLine = (s: string) => s.replace(/[\r\n\t]+/g, ' ').trim()
