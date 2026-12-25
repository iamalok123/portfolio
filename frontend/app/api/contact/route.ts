import { createHash } from 'node:crypto'
import nodemailer from 'nodemailer'
import { profile } from '@/content/profile'
import { contactSchema, escapeHtml, fieldErrors, oneLine, type ContactInput } from '@/lib/contact'
import { getDb } from '@/lib/db'

const LIMIT = 5
const HOUR = 3_600_000
const reply = (status: number, body: object) => Response.json(body, { status })

/** Counts messages per address per hour in the database, because serverless memory isn't shared. */
async function tooMany(db: NonNullable<Awaited<ReturnType<typeof getDb>>>, ip: string) {
  const key = createHash('sha256').update(`${ip}:${Math.floor(Date.now() / HOUR)}`).digest('hex')
  const limits = db.collection<{ _id: string; count: number; expires: Date }>('contactlimits')
  await limits.createIndex({ expires: 1 }, { expireAfterSeconds: 0 })
  const row = await limits.findOneAndUpdate({ _id: key }, { $inc: { count: 1 }, $setOnInsert: { expires: new Date(Date.now() + HOUR) } }, { upsert: true, returnDocument: 'after' })
  return (row?.count ?? 0) > LIMIT
}

async function sendEmail({ name, email, message }: ContactInput) {
  const { ADMIN_EMAIL, SMTP_HOST, SMTP_PORT = '587', SMTP_USER, SMTP_PASS } = process.env
  if (!ADMIN_EMAIL || !SMTP_HOST || !SMTP_USER || !SMTP_PASS) return false
  const transport = nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: SMTP_PORT === '465', auth: { user: SMTP_USER, pass: SMTP_PASS }, connectionTimeout: 8_000 })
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
  if (Number(request.headers.get('content-length') ?? 0) > 20_000) return reply(413, { message: 'That message is too long.' })
  const parsed = contactSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return reply(400, { errors: fieldErrors(parsed.error), message: 'Please check the form.' })
  const input = parsed.data
  if (input.website) return reply(200, { ok: true }) // a bot: look successful, do nothing

  const db = await getDb()
  if (db) {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    const blocked = await tooMany(db, ip).catch((e) => (console.error('Limit check failed:', e), false))
    if (blocked) return reply(429, { message: 'That’s a lot of messages in one hour.' })
  }
  // Same collection the old site used, so existing messages stay together.
  const saved = db
    ? await db.collection('messages').insertOne({ name: input.name, email: input.email, subject: 'Website message', message: input.message, read: false, createdAt: new Date(), updatedAt: new Date() }).then(() => true, (e) => (console.error('Saving failed:', e), false))
    : false
  const mailed = await sendEmail(input).catch((e) => (console.error('Email failed:', e), false))

  // Only claim success when the message is actually somewhere.
  if (!saved && !mailed) return reply(503, { message: 'The form isn’t working right now.', email: profile.email })
  return reply(201, { ok: true })
}
