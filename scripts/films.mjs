// Paints the film posters on /life into public/films. Every scene is an original drawing: no stills,
// logos or faces from the films. The titles are added by the page, in the site's own fonts.
//   node scripts/films.mjs            all of them
//   node scripts/films.mjs matrix     just one
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'

const W = 800
const H = 1200
const n = (v) => v.toFixed(1)
/** The same picture every run. */
const dice = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
const many = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join('')
const sky = (id, stops, attrs = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${attrs}>${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`
const glow = (id, colour, mid = 0.35) => `<radialGradient id="${id}"><stop offset="0" stop-color="${colour}"/><stop offset=".45" stop-color="${colour}" stop-opacity="${mid}"/><stop offset="1" stop-color="${colour}" stop-opacity="0"/></radialGradient>`
const blur = (id, by) => `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${by}"/></filter>`
/** Soft clouds, smoke and dust: noise, kept only where it is bright. */
const smoke = (id, colour, freq, seed, gain = 2.2, cut = -0.95) => {
  const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(colour.slice(i, i + 2), 16) / 255)
  return `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="5" seed="${seed}"/><feColorMatrix values="0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} ${gain} 0 0 0 ${cut}"/></filter>`
}
const all = (fill, more = '') => `<rect width="${W}" height="${H}" fill="${fill}" ${more}/>`
const stars = (count, seed, bottom = H, colour = '#fff') => { const r = dice(seed); return many(count, () => { const s = r(); return `<circle cx="${n(r() * W)}" cy="${n(r() * bottom)}" r="${n(0.5 + s ** 6 * 2.6)}" fill="${colour}" opacity="${n(0.25 + r() * 0.7)}"/>` }) }
/** A row of towers. `lit` is the share of windows with a light on. */
const city = (seed, base, min, max, fill, lit = 0, light = '#ffd58a', wide = 60) => {
  const r = dice(seed); let x = -20; let out = ''
  while (x < W + 20) {
    const w = wide * (0.6 + r() * 0.9), h = min + (max - min) * r() ** 1.5, top = base - h
    out += `<rect x="${n(x)}" y="${n(top)}" width="${n(w + 1)}" height="${n(h + 400)}" fill="${fill}"/>`
    if (r() > 0.55) out += `<path d="M${n(x + w * 0.3)} ${n(top)}v-${n(14 + r() * 20)}h${n(w * 0.4)}v40z" fill="${fill}"/><path d="M${n(x + w / 2)} ${n(top - 10)}v-${n(30 + r() * 46)}" stroke="${fill}" stroke-width="3"/>`
    if (lit) for (let wy = top + 12; wy < base - 6; wy += 14) for (let wx = x + 7; wx < x + w - 8; wx += 11) if (r() < lit) out += `<rect x="${n(wx)}" y="${n(wy)}" width="5" height="7" fill="${light}" opacity="${n(0.35 + r() * 0.65)}"/>`
    x += w
  }
  return out
}
/** Someone standing with their back to us, feet at 0,0 and about 200 tall. */
const person = (x, y, s, fill, coat = true) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}"><ellipse cy="-186" rx="12.5" ry="16"/><path d="M-6-174h12v12h-12z"/><path d="M-9-166C-26-162-33-154-34-138L-40-86q0 9 6 9t7-8l5-36 1 34-${coat ? '11 50h12' : '3 48h4'}l-1 ${coat ? 35 : 37}h17l3-70 3 70h17l-1-${coat ? 35 : 37}h${coat ? 12 : 4}l-${coat ? '11' : '3'}-${coat ? 50 : 48} 1-34 5 36q1 8 7 8t6-9L34-138C33-154 26-162 9-166z"/></g>`

const films = {
  'dark-knight': () => [
    sky('a', [[0, '#060c14'], [0.42, '#1c3e55'], [0.7, '#5a93b3'], [1, '#0a151d']]) + glow('b', '#cfeaff', 0.3) + glow('c', '#ff7a1f', 0.35) + smoke('d', '#9fc3d8', '0.004 0.009', 7) + smoke('e', '#0a0f14', '0.006 0.012', 21, 3, -1.2) + blur('f', 26) + blur('g', 5) + sky('h', [[0, '#d9f1ff', 0], [1, '#d9f1ff', 0.6]]),
    `${all('url(#a)')}${all('#000', 'filter="url(#d)" opacity=".5"')}
    <path d="M250 1000L520-20H760L330 1000Z" fill="url(#h)" filter="url(#f)" opacity=".9"/><ellipse cx="640" cy="130" rx="260" ry="150" fill="url(#b)"/>
    <g filter="url(#g)" opacity=".75">${city(11, 860, 160, 520, '#17303f', 0.05, '#bfe4ff', 52)}</g>
    <ellipse cx="170" cy="880" rx="400" ry="330" fill="url(#c)"/><ellipse cx="700" cy="930" rx="220" ry="150" fill="url(#c)" opacity=".4"/>
    ${city(5, 960, 90, 430, '#0a161f', 0.1, '#ffc27a', 74)}${all('#000', 'filter="url(#e)" opacity=".35"')}
    <path d="M-10 1210V985h250v-26h330v26h240v225z" fill="#020406"/><path d="M240 959h330" stroke="#6fa4c2" stroke-width="2" opacity=".7"/>
    <path d="M405 742c-14 0-22 12-21 28l3 16c-30 8-46 24-52 60-8 44-34 84-66 113 28-6 45-4 60 2 18-8 34-9 50-2 16-8 34-8 52 0 18-7 34-7 50 1 14-7 34-9 64-3-40-32-66-68-78-112-9-34-20-52-46-59l4-16c1-16-6-28-20-28z" fill="#010203"/><path d="M424 787c25 7 37 25 45 58 12 43 38 80 76 111" fill="none" stroke="#a9d5ee" stroke-width="3" opacity=".6"/>
    ${(() => { const r = dice(9); return many(120, () => `<circle cx="${n(r() * W)}" cy="${n(420 + r() * 640)}" r="${n(0.8 + r() * 2.2)}" fill="#ff9a45" opacity="${n(0.2 + r() * 0.7)}"/>`) })()}`,
  ],
  inception: () => [
    sky('a', [[0, '#0d1c26'], [0.5, '#a9bcc0'], [1, '#0f2029']]) + glow('b', '#fff3d6', 0.5) + blur('g', 7) + blur('h', 2) + smoke('d', '#e8eef0', '0.003 0.012', 4) + sky('t', [[0, '#fff2cf'], [0.5, '#a87734'], [1, '#2c1a08']], 'x1="0" y1="0" x2="1" y2="0"'),
    (() => {
      const half = `<g filter="url(#g)" opacity=".5">${city(31, 700, 60, 200, '#6d858e', 0, '', 44)}</g><g filter="url(#h)" opacity=".85">${city(17, 860, 90, 270, '#35505c', 0.08, '#ffe2a8', 58)}</g>${city(23, 1040, 120, 330, '#142832', 0.14, '#ffd792', 84)}`
      return `${all('url(#a)')}<ellipse cx="400" cy="600" rx="520" ry="330" fill="url(#b)"/>${half}<g transform="rotate(180 400 600) translate(38 0)">${half}</g>${all('#000', 'filter="url(#d)" opacity=".38"')}
      <ellipse cx="400" cy="600" rx="260" ry="260" fill="url(#b)" opacity=".9"/>
      <g transform="translate(400 610) rotate(7)"><path d="M-5-150h10l4 74c8 16 74 26 92 48 6 9-4 17-16 22C52 8 26 40 0 128-26 40-52 8-85-6c-12-5-22-13-16-22 18-22 84-32 92-48z" fill="url(#t)"/><ellipse cy="-26" rx="100" ry="15" fill="#fff0c9" opacity=".35"/><path d="M-100-28C-60-6 60-6 100-28" fill="none" stroke="#2c1a08" stroke-width="2" opacity=".6"/></g>
      <g fill="none" stroke="#fff6df" stroke-width="2.5" opacity=".55"><path d="M250 560c40-46 250-60 312-6"/><path d="M236 622c60 44 268 40 330-14"/></g>`
    })(),
  ],
  interstellar: () => [
    sky('a', [[0, '#010103'], [0.62, '#05070d'], [0.8, '#1b1a1c'], [1, '#07080a']]) + glow('b', '#ffb45e', 0.28) + sky('d', [[0, '#ff8a2a', 0], [0.16, '#ff9c3f'], [0.4, '#fff1d6'], [0.62, '#fff'], [0.86, '#ffa64d'], [1, '#ff7a1a', 0]], 'x1="0" y1="0" x2="1" y2="0"') + blur('f', 16) + blur('g', 5) + blur('h', 1.6) + smoke('s', '#5d6b8f', '0.004', 12, 2, -1.05) + sky('i', [[0, '#c98a4b', 0.8], [0.12, '#4a4039'], [1, '#090a0c']]),
    `${all('url(#a)')}${all('#000', 'filter="url(#s)" opacity=".4"')}${stars(420, 3, 880)}
    <ellipse cx="400" cy="450" rx="470" ry="420" fill="url(#b)" opacity=".75"/>
    <g transform="rotate(-9 400 450)"><g fill="none" stroke="url(#d)"><circle cx="400" cy="450" r="196" stroke-width="66" filter="url(#f)" opacity=".8"/><circle cx="400" cy="450" r="184" stroke-width="30" filter="url(#g)"/><circle cx="400" cy="450" r="172" stroke-width="7" filter="url(#h)"/></g>
    <circle cx="400" cy="450" r="164" fill="#000"/>
    ${many(16, (i) => `<ellipse cx="400" cy="${462}" rx="${392 - i * 13}" ry="${40 - i * 1.7}" fill="none" stroke="url(#d)" stroke-width="${i % 3 ? 2 : 5}" opacity="${n(0.25 + i * 0.045)}" ${i % 2 ? 'filter="url(#h)"' : ''}/>`)}
    <circle cx="400" cy="450" r="168" fill="none" stroke="url(#d)" stroke-width="5" filter="url(#h)"/>
    <ellipse cx="400" cy="470" rx="400" ry="15" fill="url(#d)" filter="url(#g)"/><ellipse cx="400" cy="468" rx="380" ry="5" fill="#fff" opacity=".85" filter="url(#h)"/></g>
    <path d="M0 936C170 900 300 962 470 922S720 900 800 930V1200H0Z" fill="url(#i)"/><path d="M0 936C170 900 300 962 470 922S720 900 800 930" fill="none" stroke="#ffcf94" stroke-width="2.5" opacity=".8"/>
    ${person(402, 948, 0.3, '#020203', false)}<ellipse cx="402" cy="952" rx="28" ry="4" fill="#000" opacity=".7"/>`,
  ],
  'infinity-war': () => [
    sky('a', [[0, '#0a0420'], [0.45, '#3b1370'], [0.7, '#a23a86'], [0.86, '#f08a4b'], [1, '#1a0a26']]) + glow('b', '#ffd3a1', 0.4) + smoke('d', '#c86ad0', '0.0035 0.006', 14, 2.4, -1) + smoke('e', '#2a0d58', '0.005 0.008', 8, 2.8, -1.1) + blur('f', 14) + blur('h', 3) + sky('p', [[0, '#e9a4ff'], [0.35, '#6a2aa8'], [1, '#12041f']], 'x1="0" y1="0" x2="1" y2="1"') + ['#4aa3ff', '#ffd23f', '#ff3b3b', '#b14cff', '#35e07a', '#ff8a1f'].map((c, i) => glow(`j${i}`, c, 0.35)).join(''),
    (() => {
      const r = dice(41)
      const gems = ['#4aa3ff', '#ffd23f', '#ff3b3b', '#b14cff', '#35e07a', '#ff8a1f']
      return `${all('url(#a)')}${stars(240, 6, 700)}${all('#000', 'filter="url(#d)" opacity=".75"')}${all('#000', 'filter="url(#e)" opacity=".6"')}
      <ellipse cx="400" cy="900" rx="560" ry="230" fill="url(#b)" opacity=".8"/>
      <circle cx="400" cy="500" r="190" fill="#d58cff" filter="url(#f)" opacity=".35"/><circle cx="400" cy="500" r="172" fill="url(#p)"/>
      <path d="M430 330l-26 74 34 40-44 62 30 48-40 58 14 60" fill="none" stroke="#ffd7a6" stroke-width="16" filter="url(#h)" opacity=".8"/><path d="M430 330l-26 74 34 40-44 62 30 48-40 58 14 60M394 506l-88 22-34-18M424 554l74 34 52-10M438 444l60-26" fill="none" stroke="#fff6e8" stroke-width="4"/>
      ${many(260, () => { const d = r(); const x = 470 + d * 330, y = 480 + (r() - 0.62) * (120 + d * 420), s = (1 - d) * 15 * r() + 2; return `<path d="M${n(x)} ${n(y)}l${n(s)} ${n(s * 0.35)} ${n(-s * 0.3)} ${n(s * 0.8)} ${n(-s * 0.8)} ${n(-s * 0.4)}z" fill="${r() > 0.75 ? '#ffc58a' : '#4d1d84'}" opacity="${n(1 - d * 0.6)}"/>` })}
      ${gems.map((c, i) => { const a = Math.PI * (1.12 + i * 0.152), x = 400 + Math.cos(a) * 300, y = 520 + Math.sin(a) * 330; return `<circle cx="${n(x)}" cy="${n(y)}" r="74" fill="url(#j${i})" opacity=".85"/><g transform="translate(${n(x)} ${n(y)}) rotate(${i * 17 - 40})"><path d="M0-25L17-9 12 17-9 23-19-3Z" fill="${c}"/><path d="M0-25L4-2 12 17M4-2L-19-3M4-2L17-9" stroke="#fff" stroke-width="1.6" fill="none" opacity=".8"/></g>` }).join('')}
      <path d="M0 960l90-34 60 22 90-52 70 40 100-24 90 34 110-46 80 40 110-28V1200H0Z" fill="#14071f"/>${[250, 320, 392, 470, 540].map((x, i) => person(x, [968, 960, 946, 958, 952][i], 0.36, '#0a0312', i % 2 === 0)).join('')}`
    })(),
  ],
  endgame: () => [
    sky('a', [[0, '#12060b'], [0.35, '#5b0f1c'], [0.62, '#d2442a'], [0.75, '#ffb765'], [1, '#170608']]) + glow('b', '#fff0c8', 0.5) + smoke('d', '#ff9b62', '0.0035 0.008', 19, 2.4, -1.05) + smoke('e', '#240509', '0.005 0.01', 33, 3, -1.15) + blur('f', 9) + blur('h', 2.5),
    (() => {
      const r = dice(77)
      const ring = (x, y, s) => { const k = dice(Math.round(x + y)); return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="62" ry="78" fill="#ffe2a6" opacity=".55" filter="url(#f)"/><ellipse rx="54" ry="70" fill="#fff4d4" opacity=".75"/><ellipse rx="60" ry="76" fill="none" stroke="#ff9e2c" stroke-width="9" filter="url(#h)"/>${many(60, () => { const a = k() * 6.283, l = 8 + k() * 22; return `<path d="M${n(Math.cos(a) * 62)} ${n(Math.sin(a) * 78)}l${n(Math.cos(a + 0.9) * l)} ${n(Math.sin(a + 0.9) * l)}" stroke="#ffc65c" stroke-width="1.8"/>` })}</g>` }
      return `${all('url(#a)')}${all('#000', 'filter="url(#d)" opacity=".7"')}<ellipse cx="400" cy="800" rx="480" ry="340" fill="url(#b)"/>${all('#000', 'filter="url(#e)" opacity=".7"')}
      ${ring(110, 520, 0.8)}${ring(262, 392, 0.62)}${ring(545, 378, 0.66)}${ring(702, 505, 0.86)}${ring(400, 268, 0.46)}${ring(172, 690, 0.5)}${ring(640, 684, 0.48)}
      <circle cx="400" cy="800" r="96" fill="#fff8e4"/>
      <path d="M0 900C200 862 330 880 400 876S650 860 800 896V1200H0Z" fill="#1d0709"/>
      ${many(46, (i) => person(20 + i * 17 + r() * 6, 900 - Math.sin((i / 45) * Math.PI) * 18, 0.17 + r() * 0.05, '#2c0b0d', r() > 0.5))}${[[400, 1.02], [302, 0.86], [498, 0.86], [216, 0.72], [584, 0.72], [140, 0.6], [660, 0.6]].map(([x, s], i) => person(x, 1010 - i * 4, s, '#0b0203', i % 3 === 0)).join('')}
      <path d="M0 985C240 952 560 952 800 985V1200H0Z" fill="#0b0203"/>${many(150, () => `<circle cx="${n(r() * W)}" cy="${n(200 + r() * 800)}" r="${n(0.8 + r() * 2.4)}" fill="#ffd38c" opacity="${n(0.25 + r() * 0.7)}"/>`)}`
    })(),
  ],
  matrix: () => [
    glow('b', '#8dffb6', 0.3) + sky('a', [[0, '#010604'], [0.5, '#04190e'], [1, '#010503']]) + blur('f', 12) + blur('h', 2.2) + sky('fl', [[0, '#9dffc2', 0.75], [1, '#0a3a1e', 0]]),
    (() => {
      const r = dice(101); const marks = '0123456789ZXCVNMKTLPQRS<>=+*:;{}/|'
      const drop = (size, count, op) => many(count, () => { const x = r() * W, len = 8 + Math.floor(r() * 26), y0 = -160 + r() * 1000; return `<g font-family="Consolas, Courier New, monospace" font-weight="700" font-size="${size}" transform="translate(${n(x)} ${n(y0)})">${many(len, (i) => `<text y="${i * size}" fill="${i === len - 1 ? '#e9fff1' : '#2fe37a'}" opacity="${n(op * (i === len - 1 ? 1 : (i / len) ** 1.3))}">${marks[Math.floor(r() * marks.length)].replace('<', '&lt;')}</text>`)}</g>` })
      return `${all('url(#a)')}<g opacity=".55" filter="url(#h)">${drop(13, 95, 0.8)}</g>${drop(19, 52, 0.95)}
      <ellipse cx="400" cy="720" rx="330" ry="430" fill="url(#b)" opacity=".6"/><path d="M300 960V500h200v460z" fill="#d9ffe6" filter="url(#f)"/><path d="M308 960V508h184v452z" fill="#f3fff7"/>
      <path d="M308 960h184l190 250H118z" fill="url(#fl)" opacity=".8"/>
      <g transform="translate(400 962) scale(1.62)" fill="#010302"><ellipse cy="-186" rx="12.5" ry="16"/><path d="M-6-174h12v12h-12z"/><path d="M-9-166c-17 4-24 12-25 28l-9 54q0 9 6 9t8-8l8-36-6 46C-34-44-46-22-58 2c14-6 24-6 34-2l12 2 12-66 12 66 14-2c10-3 20-3 34 2C46-24 34-46 27-73l-6-46 8 36q2 8 8 8t6-9l-9-54c-1-16-8-24-25-28z"/></g>
      <path d="M306 965L240 1200h90l44-235zM494 965l66 235h-90l-44-235z" fill="#010302" opacity=".55" filter="url(#f)"/><g opacity=".9">${drop(30, 9, 0.75)}</g>`
    })(),
  ],
  'red-notice': () => [
    `<radialGradient id="a" cx=".5" cy=".46" r=".75"><stop offset="0" stop-color="#e0202c"/><stop offset=".5" stop-color="#8c0a16"/><stop offset="1" stop-color="#1c0205"/></radialGradient>` + `<radialGradient id="g" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="#fffbe0"/><stop offset=".22" stop-color="#ffdf7a"/><stop offset=".6" stop-color="#c4841a"/><stop offset="1" stop-color="#4c2503"/></radialGradient>` + glow('b', '#ffdf9a', 0.3) + sky('s', [[0, '#fff1cf', 0.75], [1, '#fff1cf', 0]]) + sky('k', [[0, '#4a0a10'], [0.5, '#1d0306'], [1, '#090102']], 'x1="0" y1="0" x2="1" y2="0"') + blur('f', 10) + blur('h', 4),
    (() => {
      const egg = (x, y, s, turn) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="150" fill="url(#b)" opacity=".7"/><g transform="rotate(${turn})"><path id="e" d="M0-112C46-112 74-38 74 14 74 62 42 92 0 92S-74 62-74 14C-74-38-46-112 0-112Z" fill="url(#g)"/>
        <g fill="none" stroke="#6b3806" stroke-width="3" opacity=".75"><path d="M-70-14C-30 8 30 8 70-14M-74 22C-32 46 32 46 74 22M-48-74C-20-60 20-60 48-74"/>${many(9, (i) => `<path d="M${-56 + i * 14} ${n(2 + Math.sin((i / 8) * Math.PI) * 8)}l7 14 7-14" stroke-width="2.4"/>`)}</g>
        ${many(7, (i) => `<g transform="translate(${-51 + i * 17} ${n(36 + Math.sin((i / 6) * Math.PI) * 10)})"><circle r="6.4" fill="#b80f1f"/><circle cx="-2" cy="-2" r="2" fill="#fff" opacity=".9"/></g>`)}<ellipse cx="-28" cy="-52" rx="12" ry="26" transform="rotate(24 -28 -52)" fill="#fff" opacity=".6" filter="url(#h)"/></g></g>`
      const stand = (x, y, w, h) => `<ellipse cx="${x}" cy="${y}" rx="${w / 2 + 14}" ry="18" fill="#7a1119"/><ellipse cx="${x}" cy="${y - 4}" rx="${w / 2 + 14}" ry="18" fill="#a81c26"/><path d="M${x - w / 2} ${y + 8}h${w}v${h}h-${w}z" fill="url(#k)"/>`
      const beam = (d) => `<path d="${d}" stroke="#ff2b3d" stroke-width="12" opacity=".6" filter="url(#h)"/><path d="${d}" stroke="#ffd9dc" stroke-width="2.4"/>`
      return `${all('url(#a)')}<g opacity=".16" stroke="#000" stroke-width="3">${many(9, (i) => `<path d="M${i * 100} 0V1200"/>`)}</g>
      <path d="M330-20h140l170 780H160z" fill="url(#s)" filter="url(#f)" opacity=".6"/><path d="M90-20h70l90 860H10zM640-20h70l80 860H550z" fill="url(#s)" filter="url(#f)" opacity=".28"/>
      <path d="M0 930H800V1200H0z" fill="#120103"/>${stand(170, 764, 130, 500)}${stand(630, 764, 130, 500)}${egg(170, 690, 0.72, -8)}${egg(630, 690, 0.72, 8)}
      ${beam('M-10 340L810 560')}${beam('M-10 640L810 250')}${stand(400, 660, 180, 600)}${egg(400, 548, 1.14, 0)}${beam('M-10 880L810 700')}${beam('M-10 760L810 960')}${beam('M120-10L330 1210')}`
    })(),
  ],
  'bullet-train': () => [
    sky('a', [[0, '#150a3a'], [0.4, '#7a1d86'], [0.62, '#ff3f7f'], [0.78, '#ffb03a'], [1, '#1a0a2a']]) + glow('b', '#ffe58a', 0.4) + sky('t', [[0, '#ffffff'], [0.4, '#dfe8f5'], [0.7, '#7d8fb8'], [1, '#2a2f5c']]) + sky('gl', [[0, '#0b1030'], [0.6, '#27407e'], [1, '#6fd6ff']]) + sky('m', [[0, '#fff'], [0.3, '#cfc0ee'], [0.36, '#5c2f86'], [1, '#32135c']]) + blur('f', 12) + blur('h', 3),
    (() => {
      const r = dice(55); const signs = ['#22e6ff', '#ffe14a', '#ff4f9a', '#7dff8a']
      return `${all('url(#a)')}${stars(130, 8, 380)}<circle cx="400" cy="470" r="330" fill="url(#b)" opacity=".7"/><circle cx="400" cy="450" r="150" fill="#ffdf6b"/>
      <path d="M20 780L330 380q20-16 34 0l16-10 18 14 18-12q14-10 30 8L790 780z" fill="url(#m)"/>
      <g opacity=".95">${city(61, 770, 40, 170, '#2b0f4e', 0.22, '#ffd96b', 46)}</g>
      ${many(16, (i) => { const x = i < 8 ? r() * 190 : 610 + r() * 170, y = 480 + r() * 260, h = 50 + r() * 90, c = signs[i % 4]; return `<rect x="${n(x)}" y="${n(y)}" width="22" height="${n(h)}" rx="3" fill="${c}" opacity=".55" filter="url(#h)"/><rect x="${n(x)}" y="${n(y)}" width="22" height="${n(h)}" rx="3" fill="#1a0833" stroke="${c}" stroke-width="2.5"/>${many(Math.floor(h / 20), (k) => `<path d="M${n(x + 6)} ${n(y + 10 + k * 19)}h10m-5-4v11" stroke="${c}" stroke-width="2.4"/>`)}` })}
      <path d="M0 764H800V1200H0z" fill="#120622"/><g stroke="#ff7ab0" opacity=".85">${many(12, (i) => `<path d="M${n(400 + (i - 5.5) * 24)} 800L${n(400 + (i - 5.5) * 230)} 1200" stroke-width="${i % 3 ? 2 : 5}" opacity=".5"/>`)}</g>
      <g><path d="M226 1130C200 900 262 640 400 560c138 80 200 340 174 570z" fill="#ff3f7f" filter="url(#f)" opacity=".55"/><path d="M232 1124C214 900 268 662 400 584c132 78 186 316 168 540q-168 44-336 0z" fill="url(#t)"/>
      <path d="M300 800c14-70 50-128 100-160 50 32 86 90 100 160-60-26-140-26-200 0z" fill="url(#gl)"/><path d="M322 776c16-46 40-86 70-112" stroke="#d8f6ff" stroke-width="6" fill="none" opacity=".7"/><path d="M400 640v142" stroke="#dfe8f5" stroke-width="5"/>
      <path d="M236 1010c100 34 228 34 328 0l2 42c-104 32-228 32-332 0z" fill="#2447d8"/><path d="M400 820v176" stroke="#8d9cc4" stroke-width="3"/>
      <g><ellipse cx="292" cy="930" rx="60" ry="34" fill="#fff6c9" filter="url(#f)"/><ellipse cx="508" cy="930" rx="60" ry="34" fill="#fff6c9" filter="url(#f)"/><path d="M262 946c4-26 28-44 58-46-4 24-26 44-58 46zM538 946c-4-26-28-44-58-46 4 24 26 44 58 46z" fill="#fffdf0"/></g></g>
      <g stroke-linecap="round">${many(54, () => { const a = r() * 6.283, d = 330 + r() * 260, l = 60 + r() * 190; const x = 400 + Math.cos(a) * d, y = 720 + Math.sin(a) * d; return y > 380 ? `<path d="M${n(x)} ${n(y)}l${n(Math.cos(a) * l)} ${n(Math.sin(a) * l)}" stroke="${signs[Math.floor(r() * 4)]}" stroke-width="${n(1 + r() * 4)}" opacity="${n(0.25 + r() * 0.55)}"/>` : '' })}</g>`
    })(),
  ],
  'john-wick': () => [
    sky('a', [[0, '#03040c'], [0.45, '#232c78'], [0.76, '#8a2aa0'], [1, '#04040c']]) + glow('b', '#ff3aa0', 0.32) + glow('c', '#2ec7ff', 0.3) + blur('f', 9) + blur('h', 3) + blur('r', 4) + smoke('d', '#6a78e0', '0.004 0.01', 27, 2.2, -1) + sky('w', [[0, '#1a1546'], [1, '#03030a']]),
    (() => {
      const r = dice(29)
      const wall = (x, dir) => `<path d="M${x} -10h${dir * 250}l${dir * -130} 640v330h${dir * -120}z" fill="#070919"/>`
      const neon = (d, c, w = 7) => `<path d="${d}" stroke="${c}" stroke-width="${w * 2.6}" fill="none" filter="url(#f)"/><path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/><path d="${d}" stroke="#fff" stroke-width="${w * 0.35}" fill="none"/>`
      const lights = `${neon('M44 250h84v150h-84z', '#ff3aa0')}${neon('M64 285h44M64 325h44M64 365h44', '#ff3aa0', 5)}${neon('M690 200v250', '#2ec7ff', 9)}${neon('M722 240v170', '#2ec7ff', 6)}${neon('M58 480c40-30 70 30 104 0', '#ffb13a', 6)}${neon('M650 520h64l-22 52h-46z', '#b14cff', 6)}`
      const cast = `${person(388, 950, 1.72, '#020207')}<g transform="translate(560 950) scale(1.1)" fill="#020207"><path d="M-46 0l5-46c-7-17-3-36 10-46 15-10 32-10 44-15l5-26-6-14c4-10 15-14 25-10l9-14 7 17 21 9c5 6 0 13-7 13l-15 2-9 30c4 27-3 45-12 58l5 42H22l-4-36-26 3-10 5 1 28zM-44-60c-18-3-30-15-34-34 9 9 21 13 36 12z"/></g>`
      return `${all('url(#a)')}<ellipse cx="400" cy="660" rx="280" ry="390" fill="url(#b)"/><ellipse cx="560" cy="520" rx="330" ry="330" fill="url(#c)" opacity=".45"/>
      <g filter="url(#h)">${city(44, 900, 200, 480, '#0e1238', 0.1, '#ff9ad0', 46)}</g>${wall(-10, 1)}${wall(810, -1)}${lights}${all('#000', 'filter="url(#d)" opacity=".55"')}
      <path d="M0 950H800V1200H0z" fill="url(#w)"/><g transform="translate(0 1900) scale(1 -1)" opacity=".55" filter="url(#r)">${lights}</g><g fill="#ff3aa0" opacity=".45" filter="url(#h)">${many(18, () => `<ellipse cx="${n(120 + r() * 560)}" cy="${n(966 + r() * 200)}" rx="${n(20 + r() * 80)}" ry="${n(1.5 + r() * 3)}"/>`)}</g><g transform="translate(0 1900) scale(1 -1)" opacity=".85" filter="url(#h)">${cast}</g>${cast}
      
      <g stroke="#cfd8ff" stroke-linecap="round">${many(330, () => { const l = 14 + r() * 50; return `<path d="M${n(r() * 840)} ${n(r() * H)}l${n(-l * 0.16)} ${n(l)}" stroke-width="${n(0.7 + r() * 1.3)}" opacity="${n(0.1 + r() * 0.4)}"/>` })}</g>`
    })(),
  ],
  'top-gun': () => [
    sky('a', [[0, '#1d1238'], [0.3, '#7b2a52'], [0.52, '#ee6a35'], [0.68, '#ffc65a'], [0.76, '#ffe7a6']]) + glow('b', '#fff3c4', 0.5) + smoke('d', '#ffb27a', '0.0022 0.014', 37, 2.5, -1.05) + smoke('e', '#4a1838', '0.003 0.018', 3, 2.7, -1.15) + blur('f', 12) + blur('h', 3) + sky('s', [[0, '#ffcf7a'], [0.2, '#c4552f'], [1, '#160a1e']]) + sky('v', [[0.47, '#fff1d6', 0.9], [0.72, '#fff1d6', 0]], 'gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1200"') + sky('j', [[0, '#4c4660'], [0.5, '#1b1728'], [1, '#07060d']]),
    (() => {
      const r = dice(63)
      return `${all('url(#a)')}${all('#000', 'filter="url(#d)" opacity=".7"')}<circle cx="400" cy="800" r="420" fill="url(#b)"/><circle cx="400" cy="800" r="170" fill="#fff8dc"/>${all('#000', 'filter="url(#e)" opacity=".65"')}
      <path d="M0 880H800V1200H0z" fill="url(#s)"/>${many(70, () => { const y = 886 + r() ** 1.6 * 300, w = 20 + r() * 110 * (1 + (y - 886) / 160); return `<ellipse cx="${n(400 + (r() - 0.5) * (200 + (y - 886) * 1.2))}" cy="${n(y)}" rx="${n(w / 2)}" ry="${n(1.2 + r() * 2.4)}" fill="#ffe6a0" opacity="${n(0.25 + r() * 0.6)}"/>` })}
      <path d="M520 884l-22-20h118v-22h10v-20h8v-26h5v26h12v12h18v30h132v20z" fill="#160a1e"/><path d="M540 863l10-7 16 1 6-6 3 6 14 6z" fill="#160a1e"/>
      <g fill="none" stroke="url(#v)" stroke-linecap="round" filter="url(#h)"><path d="M352 560C330 700 250 900 90 1200" stroke-width="13"/><path d="M448 560C470 700 550 900 710 1200" stroke-width="13"/></g>
      <g transform="translate(400 410) scale(1.55)"><g filter="url(#f)" opacity=".9"><ellipse cx="-15" cy="126" rx="12" ry="38" fill="#ff8b2a"/><ellipse cx="15" cy="126" rx="12" ry="38" fill="#ff8b2a"/></g><path d="M-15 104l-8 14 8 40 8-40zM15 104l-8 14 8 40 8-40z" fill="#fff2c0"/>
      <path d="M0-142c6 18 11 40 13 66l14 34 6 28 98 58v18l-94-14-4 22 42 34v14l-48-8-6 10H6L0 100l-6 6h-15l-6-10-48 8V90l42-34-4-22-94 14V30l98-58 6-28 14-34c2-26 7-48 13-66z" fill="url(#j)"/>
      <path d="M-30 78l-14-52-8-2 4 58zM30 78l14-52 8-2-4 58z" fill="#0b0912"/><path d="M0-96c6 10 8 24 7 42l-7 10-7-10c-1-18 1-32 7-42z" fill="#ffb65c"/><path d="M-2-88c-3 8-4 18-3 30" stroke="#fff3d0" stroke-width="2" fill="none"/>
      <g stroke="#ffb878" stroke-width="1.6" fill="none" opacity=".8"><path d="M13-76l14 34 6 28 98 58"/><path d="M-13-76l-14 34-6 28-98 58"/><path d="M0-40V96M-27-42h54M-37 34l22-10M37 34l-22-10"/></g><path d="M-131 24v34M131 24v34" stroke="#0b0912" stroke-width="5"/></g>`
    })(),
  ],
}

/** Film grain and darker edges, the same on every poster. */
const finish = `<radialGradient id="edge" cx=".5" cy=".46" r=".78"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".62"/></radialGradient><linearGradient id="foot" x1="0" y1="0" x2="0" y2="1"><stop offset=".66" stop-color="#000" stop-opacity="0"/><stop offset=".9" stop-color="#000" stop-opacity=".8"/></linearGradient><filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 .9 0 0 0 -.42"/></filter>`

await mkdir('public/films', { recursive: true })
const only = process.argv.slice(2)
await Promise.all(Object.entries(films).filter(([name]) => !only.length || only.includes(name)).map(async ([name, draw]) => {
  const [defs, art] = draw()
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${defs}${finish}</defs>${art}${all('url(#edge)')}${all('url(#foot)')}${all('#fff', 'filter="url(#grain)" opacity=".16"')}</svg>`
  const { size } = await sharp(Buffer.from(svg), { unlimited: true }).webp({ quality: 80, smartSubsample: true }).toFile(`public/films/${name}.webp`)
  console.log(name, Math.round(size / 1024), 'KB')
}))
