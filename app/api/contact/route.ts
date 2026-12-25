import nodemailer from 'nodemailer'
import { profile } from '@/content/profile'
import { contactSchema, escapeHtml, fieldErrors, oneLine, type ContactInput } from '@/lib/contact'
import { getDb } from '@/lib/db'
import { countUp, DAY, fromThisSite, HOUR, readJson, visitor, type Counter } from '@/lib/guard'

// Per visitor and hour, then for everyone together and day: past the first the message is still
// saved but not emailed, so a flood can't use up the mail account. Past the second it is refused.
const EACH = 5
const EMAILS = 40
const MESSAGES = 300
const reply = (status: number, body: object) => Response.json(body, { status })

async function sendEmail({ name, email, message }: ContactInput) {
  const { ADMIN_EMAIL, SMTP_HOST, SMTP_PORT = '587', SMTP_USER, SMTP_PASS } = process.env
  if (!ADMIN_EMAIL || !SMTP_HOST || !SMTP_USER || !SMTP_PASS) return false
  const transport = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: SMTP_PORT === '465', requireTLS: true, auth: { user: SMTP_USER, pass: SMTP_PASS }, connectionTimeout: 8_000 })
  await transport.sendMail({
    from: { name: 'alokhotta.site', address: SMTP_USER },
    to: ADMIN_EMAIL,
    replyTo: { name: oneLine(name), address: email },
    subject: `Message from ${oneLine(name)}`,
    text: `${message}\n\n${name} <${email}>`,
    html: `<p style="white-space:pre-line;font:16px/1.6 sans-serif">${escapeHtml(message)}</p><p style="font:14px sans-serif;color:#555">${escapeHtml(name)}, ${escapeHtml(email)}</p>`,
  })
  return true
}

export async function POST(request: Request) {
  if (!fromThisSite(request)) return reply(403, { message: 'Please use the form on the site.' })
  const body = await readJson(request, 20_000)
  if (body.status !== 200) return reply(body.status, { message: body.status === 413 ? 'That message is too long.' : 'Please check the form.' })
  const parsed = contactSchema.safeParse(body.data)
  if (!parsed.success) return reply(400, { errors: fieldErrors(parsed.error), message: 'Please check the form.' })
  const input = parsed.data
  if (input.website) return reply(200, { ok: true }) // a bot: look successful, do nothing

  const db = await getDb()
  const counts = (db?.collection('contactlimits') ?? null) as unknown as Counter | null
  if (await countUp(counts, `contact:${visitor(request)}`, HOUR) > EACH) return reply(429, { message: 'That’s a lot of messages in one hour.' })
  const today = await countUp(counts, 'contact:everyone', DAY)
  if (today > MESSAGES) return reply(429, { message: 'The form is resting today.', email: profile.email })
  // Same collection the old site used, so existing messages stay together.
  const saved = db
    ? await db.collection('messages').insertOne({ name: input.name, email: input.email, subject: 'Website message', message: input.message, read: false, createdAt: new Date(), updatedAt: new Date() }).then(() => true, (e) => (console.error('Saving failed:', e), false))
    : false
  const mailed = today <= EMAILS && await sendEmail(input).catch((e) => (console.error('Email failed:', e), false))

  // Only claim success when the message is actually somewhere.
  if (!saved && !mailed) return reply(503, { message: 'The form isn’t working right now.', email: profile.email })
  return reply(201, { ok: true })
}
