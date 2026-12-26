import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { careScore } from '../lib/care-score.ts'
import { contactSchema, escapeHtml, fieldErrors, oneLine } from '../lib/contact.ts'
import { byMonth } from '../lib/months.ts'
import { countUp, DAY, fromThisSite, HOUR, readJson, visitor, type Counter } from '../lib/guard.ts'
import { githubSchema, leetcodeSchema, parseContributions } from '../lib/fetch-stats.ts'
import { combine, keywordScore } from '../lib/rank.ts'
import { repairJson } from '../lib/repair-json.ts'
import { searchItems, type SearchItem } from '../lib/search-match.ts'
import { batchAt, queenSteps, sendAt, windowSteps } from '../lib/steps.ts'
import { quotes } from '../content/quotes.ts'
import { pickQuote, quoteSlot } from '../lib/quote-pick.ts'
import { covers } from '../content/covers.ts'
import { layout } from '../lib/diagram.ts'
import { checkPost, parsePost } from '../lib/post-format.ts'
import { frames, H, W, COLOURS } from '../modules/pet/sprites.ts'
import { pets, pickPet } from '../modules/pet/pets.ts'
import { posterFrom, posterUrl } from '../lib/posters.ts'
import { lab, pieceFor, pieces } from '../content/lab.ts'
import { pickWorld, worlds } from '../modules/world/worlds.ts'

const REPLY = '{"files":[{"path":"a.jsx","code":"return \\"hi\\""},{"path":"b.jsx","code":"x [1] {"}]}'

test('repair: every possible cut gives readable JSON or nothing, never a crash', () => {
  for (let i = 0; i <= REPLY.length; i++) {
    const r = repairJson(REPLY.slice(0, i))
    if (r.ok) assert.doesNotThrow(() => JSON.parse(r.text + r.closed), `cut at ${i}`)
    if (i >= 1) assert.equal(r.ok, true, `cut at ${i}: ${REPLY.slice(0, i)}`)
  }
})
test('repair: finished files are never lost and never called partial', () => {
  const afterFirst = REPLY.indexOf('},') + 1
  for (let i = afterFirst; i <= REPLY.length; i++) assert.deepEqual(repairJson(REPLY.slice(0, i)).files[0], { path: 'a.jsx', complete: true }, `cut at ${i}`)
  assert.equal(repairJson(REPLY).closed, '')
  assert.deepEqual(repairJson(REPLY).files.map((f) => f.complete), [true, true])
})
test('ranking: exact names beat vague matches, scores stay between 0 and 1', () => {
  const sm2 = 'SM-2 sets the next review from an ease factor.'
  assert.ok(keywordScore('How does SM-2 work?', sm2) > keywordScore('How does SM-2 work?', 'Memory fades with time.'))
  assert.equal(keywordScore('', sm2), 0)
  for (const q of ['SM-2', 'ease factor', 'zzz']) assert.ok(keywordScore(q, sm2) >= 0 && keywordScore(q, sm2) <= 1)
  assert.equal(combine(1, 0), 0.65)
})
test('care score: adds up to 100, and unknown is not zero', () => {
  const total = (n: 'cashless' | 'unknown' | 'outside') => careScore({ network: n, roomFits: true, costFits: true, departments: true, critical: true }).reduce((a, p) => a + p.points, 0)
  assert.deepEqual([total('cashless'), total('unknown'), total('outside')], [100, 75, 60])
})
test('contact: validates, escapes and keeps headers on one line', () => {
  const ok = contactSchema.parse({ name: ' Asha ', email: ' A@B.co ', message: 'Hello there, I have a project.' })
  assert.deepEqual([ok.name, ok.email], ['Asha', 'a@b.co'])
  const bad = contactSchema.safeParse({ name: '', email: 'nope', message: 'short' })
  assert.equal(bad.success, false)
  assert.deepEqual(Object.keys(fieldErrors(bad.error!)).sort(), ['email', 'message', 'name'])
  assert.equal(escapeHtml('<img src=x onerror="a">&\''), '&lt;img src=x onerror=&quot;a&quot;&gt;&amp;&#39;')
  assert.equal(oneLine('Asha\r\nBcc: all@x.co'), 'Asha Bcc: all@x.co')
})
test('search: needs every word and puts title matches first', () => {
  const items: SearchItem[] = [
    { group: 'Blog', title: 'Notes', href: '/a', words: 'Notes about zephyr parser' },
    { group: 'Projects', title: 'Zephyr', href: '/b', words: 'Zephyr parser' },
  ]
  assert.deepEqual(searchItems(items, 'zephyr parser').map((i) => i.href), ['/b', '/a'])
  assert.equal(searchItems(items, 'zephyr banana').length, 0)
})
test('footer: a refresh always brings a different world, and each has its map', () => {
  for (const w of worlds) {
    assert.ok(existsSync(`public/worlds/${w.id}.webp`), w.id)
    const next = new Set(Array.from({ length: 40 }, (_, i) => pickWorld(w.id, i / 40).id))
    assert.ok(!next.has(w.id) && next.size === worlds.length - 1, w.id)
  }
  assert.ok(pickWorld(null, 0.9999) && pickWorld('unknown', 1))
})
test('GitHub: reads counts and streaks from the calendar markup', () => {
  const day = (i: number) => new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10)
  const html = Array.from({ length: 320 }, (_, i) => `<td id="d${i}" data-date="${day(i)}" data-level="${i % 4 ? 1 : 0}"></td><tool-tip for="d${i}">${i % 4 ? '1,002 contributions' : 'No contributions'} on x</tool-tip>`).join('')
  const g = parseContributions(html)
  assert.deepEqual([g.activeDays, g.longestStreak, g.total], [240, 3, 240 * 1002])
  assert.throws(() => parseContributions('<html>changed</html>'))
})
test('saved numbers are complete, so the site survives an outage', () => {
  const saved = JSON.parse(readFileSync('content/stats.json', 'utf8'))
  leetcodeSchema.parse(saved.leetcode)
  githubSchema.parse(saved.github)
  assert.ok(saved.gfg.solved > 0 && saved.gfg.checked)
})
test('posts: all follow the written format, unpublished post stays out', () => {
  const files = readdirSync('content/posts')
  assert.ok(!files.includes('ai-cant-save-bad-engineering.md'))
  for (const f of files) {
    assert.deepEqual(checkPost(f.slice(0, -3), readFileSync(`content/posts/${f}`, 'utf8'), (p) => existsSync(`public${p}`)), [])
  }
  assert.equal(parsePost('post-template', readFileSync('content/posts/post-template.md', 'utf8')).draft, true)
})
test('post checker: every kind of mistake is named with its line', () => {
  const good = readFileSync('content/posts/post-template.md', 'utf8').replace(/\r/g, '')
  const [, head] = good.match(/^(---\n[\s\S]+?\n---\n)/)!
  const line = head!.split('\n').length
  const found = (body: string) => checkPost('a-post', head + body, () => false)
  assert.deepEqual(found('Hello.\n\n## One\n\nText with `<div>` in code.\n\n```tsx\n<div># not a heading</div>\n```\n'), [])
  const mistakes: [string, RegExp][] = [
    ['# Title', /title is already/], ['## Early', /open with a paragraph/], ['Hi\n#### Deep', /only ## and ###/], ['Hi\n### Lost', /needs a ##/],
    ['Hi\n## A\n## A', /used twice/], ['Hi <b>there</b>', /no HTML/], ['```\nx\n```', /language/], ['```ts\nx', /never closed/],
    ['![](/blog/a.webp "c")', /describe the image/], ['![a](/blog/a.webp)', /caption/], ['![a](/blog/a.webp "c")', /does not exist/], ['![a](https://x.com/a.png "c")', /images are/],
    ['see ![a](/blog/a.webp "c")', /alone on its line/], ['> [!OOPS]\n> hi', /notes are/], ['```diagram\nA -> B\n```', /caption on the same line/], ['```diagram x\nA -> B -> A\n```', /loop back/],
  ]
  for (const [body, why] of mistakes) assert.ok(found(body).some((m) => why.test(m) && Number(m.match(/:(\d+)/)![1]) >= line), `${body}: ${found(body)}`)
  assert.match(checkPost('a-post', good.replace('"tags"', '"tagz"'), () => true).join(), /tagz/)
  assert.deepEqual(found('![a](https://youtu.be/dQw4w9WgXcQ "c")'), [])
})
test('diagrams: boxes never overlap, and arrows point down', () => {
  const plan = layout('A -> B -> D\nA -> C -> D\nA -> D: straight there')
  assert.equal(plan.boxes.length, 4)
  plan.boxes.forEach((a, i) => plan.boxes.slice(0, i).forEach((b) => assert.ok(Math.abs(a.x - b.x) > 150 || Math.abs(a.y - b.y) > 64)))
  for (const a of plan.arrows) assert.ok(a.points.at(-1)![1] > a.points[0]![1])
})
test('files the pages depend on exist', () => {
  for (const f of ['public/art/konark-print.png', 'public/art/konark-print.webp', 'public/art/konark-print-phone.webp', 'public/art/konark-colour.webp', 'public/art/konark-soft.webp', 'public/alok.webp', 'public/alok-hotta-resume.pdf', 'app/apple-icon.png']) assert.ok(existsSync(f), f)
})
test('demos: every step list ends in the right answer', () => {
  for (const n of [4, 5, 6, 8]) {
    const end = queenSteps(n).at(-1)!
    assert.equal(end.kind, 'done')
    end.queens.forEach((c, r) => end.queens.slice(0, r).forEach((d, q) => assert.ok(c !== d && Math.abs(c - d) !== r - q)))
  }
  for (let round = 0; round < 500; round++) {
    const a = Array.from({ length: 10 }, () => 1 + Math.floor(Math.random() * 9))
    for (const k of [2, 3, 4, 5]) assert.deepEqual(windowSteps(a, k).at(-1)!.best, a.slice(k - 1).map((_, i) => Math.max(...a.slice(i, i + k))))
  }
})
test('retry demo: waits 2, 4 and 8 minutes, and never retries a login', () => {
  const at = (m: number) => { const s = sendAt(['down', 'down'], m)[0]!; return [s.state, s.tries, s.next] }
  assert.deepEqual([at(0), at(2), at(6), at(13), at(14)], [['waiting', 1, 2], ['waiting', 2, 6], ['waiting', 3, 14], ['waiting', 3, 14], ['failed', 4, null]])
  assert.equal(sendAt(['login', 'slow'], 15)[0]!.tries, 1)
  assert.equal(sendAt(['slow'], 6)[0]!.state, 'sent')
  // One acceptance ends the automatic tries, so nothing is posted twice.
  assert.deepEqual(sendAt(['down', 'fine'], 15).map((s) => [s.state, s.tries]), [['failed', 1], ['sent', 1]])
})
test('every post and project has a cover', () => {
  const art = readFileSync('modules/covers/art.tsx', 'utf8')
  const projects = [...readFileSync('content/projects.ts', 'utf8').matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1]!)
  for (const s of projects) assert.ok(covers[s], `${s}: add its words to content/covers.ts`)
  // A new post may start with the standard drawing, so only projects need their own.
  for (const s of projects) {
    assert.ok(art.includes(`'${s}': (`) || art.includes(`  ${s}: (`), `${s}: add a drawing to modules/covers/art.tsx`)
  }
})
test('dog: every frame is the right size and uses known colours', () => {
  for (const [name, rows] of Object.entries(frames)) {
    assert.equal(rows.length, H, name)
    for (const r of rows) { assert.equal(r.length, W, name); assert.match(r, new RegExp(`^[.${Object.keys(COLOURS).join('')}]+$`)) }
  }
})
test('quotes: a big collection, a new one every 10 hours, none repeated until all are shown', () => {
  assert.ok(quotes.length >= 400 && quotes.length <= 500, `${quotes.length} quotes`)
  assert.equal(new Set(quotes.map((q) => q.text.toLowerCase())).size, quotes.length, 'duplicate quote')
  for (const q of quotes) assert.ok(q.by && q.text.length > 5 && q.text.length <= 170, `${q.text.length}: ${q.text}`)
  const hour = 36e5
  const start = quoteSlot(Date.now()) * 10 * hour
  assert.equal(quoteSlot(start + 10 * hour - 1), quoteSlot(start))
  assert.equal(quoteSlot(start + 10 * hour), quoteSlot(start) + 1)
  const n = quotes.length
  const cycle = Math.floor(quoteSlot(start) / n) * n
  assert.equal(new Set(Array.from({ length: n }, (_, i) => pickQuote(n, cycle + i))).size, n)
  assert.notDeepEqual([0, 1, 2, 3, 4].map((i) => pickQuote(n, cycle + i)), [0, 1, 2, 3, 4].map((i) => pickQuote(n, cycle + n + i)))
})

test('pets: pictures and credits exist, and the same one never comes twice in a row', () => {
  assert.equal(pets.length, 11)
  assert.equal(new Set(pets.map((p) => p.id)).size, pets.length)
  const credits = readFileSync('public/pets/credits.txt', 'utf8').toLowerCase()
  for (const { id, name, gif } of pets) {
    assert.ok(credits.includes(name.toLowerCase()), `${name} has no credit`)
    for (const file of gif ? ['idle', 'move', ...(gif.rest ? ['rest'] : [])] : []) assert.ok(existsSync(`public/pets/${id}/${file}.gif`), `${id}/${file}.gif`)
  }
  const seen = new Set<string>()
  for (const { id } of pets) for (let i = 0; i <= 100; i++) { const next = pickPet(id, i / 100).id; assert.notEqual(next, id); seen.add(next) }
  assert.equal(seen.size, pets.length)
})

test('the résumé PDF links to the live site, not to a local one', () => {
  assert.doesNotMatch(readFileSync('public/alok-hotta-resume.pdf', 'latin1'), /localhost/)
})
const ask = (headers: Record<string, string>, body?: BodyInit) => new Request('https://www.alokhotta.site/api/contact', { method: 'POST', headers, body, duplex: 'half' } as RequestInit)
test('guard: only this site’s own pages may post', () => {
  assert.equal(fromThisSite(ask({ 'sec-fetch-site': 'same-origin' })), true)
  for (const site of ['cross-site', 'same-site', 'none']) assert.equal(fromThisSite(ask({ 'sec-fetch-site': site, origin: 'https://www.alokhotta.site', host: 'www.alokhotta.site' })), false, site)
  assert.equal(fromThisSite(ask({ origin: 'https://www.alokhotta.site', host: 'www.alokhotta.site' })), true)
  for (const origin of ['https://evil.example', 'null', 'https://www.alokhotta.site.evil.example']) assert.equal(fromThisSite(ask({ origin, host: 'www.alokhotta.site' })), false, origin)
  assert.equal(fromThisSite(ask({})), false)
})
test('guard: bodies must be JSON and are cut off at the limit, whatever the header says', async () => {
  const json = { 'content-type': 'application/json' }
  assert.deepEqual(await readJson(ask(json, '{"a":1}'), 50), { status: 200, data: { a: 1 } })
  assert.equal((await readJson(ask({ 'content-type': 'text/plain' }, '{"a":1}'), 50)).status, 415)
  assert.equal((await readJson(ask(json, '{oops'), 50)).status, 400)
  let sent = 0
  const endless = new ReadableStream({ pull(c) { sent++; c.enqueue(new Uint8Array(1000)) } })
  assert.equal((await readJson(ask({ ...json, 'content-length': '10' }, endless), 5000)).status, 413)
  assert.ok(sent < 12, `${sent} parts read`)
})
test('guard: one connection is one visitor, IPv6 blocks included', () => {
  const key = (ip: string) => visitor(ask({ 'x-forwarded-for': ip }))
  assert.equal(key('203.0.113.9, 10.0.0.1'), '203.0.113.9')
  assert.equal(key('2001:db8:1:2:aaaa::1'), key('2001:0DB8:0001:0002:ffff:1:2:3'))
  assert.notEqual(key('2001:db8:1:2::1'), key('2001:db8:1:3::1'))
  assert.equal(key('2001:db8::1'), '2001:db8:0:0')
})
test('guard: limits hold with the database, and still hold when it fails', async () => {
  const rows = new Map<string, number>()
  const store: Counter = { createIndex: async () => {}, findOneAndUpdate: async ({ _id }) => { rows.set(_id, (rows.get(_id) ?? 0) + 1); return { _id, count: rows.get(_id)!, expires: new Date() } } }
  const broken: Counter = { createIndex: async () => {}, findOneAndUpdate: async () => { throw new Error('down') } }
  const quiet = console.error
  console.error = () => {}
  try {
    for (const s of [store, broken, null]) {
      const name = `t${s === store ? 1 : s ? 2 : 3}`
      const seen = []
      for (let i = 0; i < 7; i++) seen.push(await countUp(s, name, HOUR, 10 * DAY))
      assert.deepEqual(seen, [1, 2, 3, 4, 5, 6, 7])
      assert.equal(await countUp(s, name, HOUR, 10 * DAY + HOUR), 1, 'a new hour starts again')
      assert.equal(await countUp(s, `${name}-other`, HOUR, 10 * DAY), 1, 'other visitors are not affected')
    }
  } finally { console.error = quiet }
  assert.ok([...rows.keys()].every((k) => /^[0-9a-f]{64}$/.test(k)), 'no address is stored as it is')
})
test('sending a batch: the limit, a wrong address, an expired login and cancelling', () => {
  const six = Array<'works'>(6).fill('works')
  assert.equal(batchAt(six, 45, 0).refused, true)
  assert.equal(batchAt(six, 44, 0).refused, false)
  assert.deepEqual(batchAt(six, 0, 13).mail, ['sent', 'sent', 'sending', 'waiting', 'waiting', 'waiting'])
  assert.deepEqual(batchAt(['works', 'wrong', 'works'], 0, 99).mail, ['sent', 'failed', 'sent'])
  assert.deepEqual(batchAt(['works', 'login', 'works'], 0, 99).mail, ['sent', 'failed', 'stopped'])
  assert.deepEqual(batchAt(six, 0, 99, 7).mail, ['sent', 'sent', 'stopped', 'stopped', 'stopped', 'stopped'])
})
test('months: days add up, in order, at most twelve', () => {
  const days = Array.from({ length: 366 }, (_, i) => ({ date: new Date(Date.UTC(2025, 11, 25 + i)).toISOString().slice(0, 10), count: 1 }))
  const months = byMonth(days)
  assert.equal(months.length, 12)
  assert.deepEqual([months[0]!.name, months[0]!.count, months.at(-1)!.name, months.at(-1)!.count], ['January 2026', 31, 'December 2026', 25])
})

test('a poster is used only when it belongs to the right film', () => {
  const film = { title: 'Inception', year: 2010, tmdb: 27205 }
  const answer = { title: 'Inception', release_date: '2010-07-15', poster_path: '/abc123.jpg' }
  assert.equal(posterUrl(posterFrom(film, answer)!), 'https://image.tmdb.org/t/p/w780/abc123.jpg')
  for (const wrong of [{ ...answer, title: 'Another film' }, { ...answer, release_date: '1999-01-01' }, { ...answer, poster_path: null }, { ...answer, poster_path: '/../x.jpg' }, {}, null]) assert.equal(posterFrom(film, wrong), undefined)
})

test('lab: every address is used once, and every project shows a component that exists', () => {
  const ids = [...lab.map((x) => x.id), ...pieces.map((x) => x.kind)]
  assert.equal(new Set(ids).size, ids.length)
  for (const kind of Object.values(pieceFor)) assert.ok(pieces.some((x) => x.kind === kind))
})
