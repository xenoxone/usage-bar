// Characters of the themes other than mecha. A head is drawn in the same 100 x 96
// box as the mecha heads; its body sits underneath, in costume.ts's 100 x 106 box.
import { anim, move } from './skins'
import type { Mood } from '../types'

export type Sex = 'male' | 'female'
export type Age = 'child' | 'teen' | 'adult' | 'middle' | 'elder'
export const AGES: Age[] = ['child', 'teen', 'adult', 'middle', 'elder']

export type Person = {
  theme: string
  /** the gender shown when none is chosen */
  lean: Sex
  head: (sex: Sex, age: Age, mood: Mood) => string
  body: (sex: Sex, age: Age, mood: Mood) => string
  /** a finished picture: it takes no body, holiday hat, gender or age */
  still?: boolean
}

const mirror = (left: string) => `${left}<g transform="translate(100 0) scale(-1 1)">${left}</g>`
const stroke = (d: string, color: string, width = 2.4) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`

// ---- faces -------------------------------------------------------------

type EyeStyle = 'anime' | 'chibi' | 'sharp' | 'hero'

// Both eyes at x = 50 -/+ gap, following the mood.
const eyes = (mood: Mood, style: EyeStyle, iris: string, y: number, gap: number) => {
  const l = 50 - gap
  const r = 50 + gap
  const ink = '#1f2937'
  const [rx, ry] = style === 'chibi' ? [6.5, 8.5] : style === 'anime' ? [5.5, 7.5] : style === 'sharp' ? [5.5, 3.6] : [4.5, 4.5]
  const open = (x: number) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx + 1}" ry="${ry + 0.6}" fill="#fff"/><ellipse cx="${x}" cy="${y + 0.6}" rx="${rx - 0.6}" ry="${ry - 0.3}" fill="${iris}"/><ellipse cx="${x}" cy="${y + 1}" rx="${rx / 2.6}" ry="${ry / 2.2}" fill="${ink}"/><circle cx="${x - rx / 3}" cy="${y - ry / 3}" r="${style === 'sharp' ? 1 : 1.9}" fill="#fff"/>${stroke(`M${x - rx - 1.5} ${y - ry + 1}Q${x} ${y - ry - 3} ${x + rx + 1.5} ${y - ry + 1}`, ink, 2)}`
  const both = open(l) + open(r)
  const lids = (d: (x: number) => string, color = ink) => stroke(d(l) + d(r), color, 2.6)
  if (mood === 'happy') return lids(x => `M${x - 6} ${y + 2}q6-8 12 0`)
  if (mood === 'sleepy') return lids(x => `M${x - 6} ${y}q6 5 12 0`)
  if (mood === 'error') return lids(x => `M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8`, '#dc2626')
  if (mood === 'praised') return `<g>${[l, r].map(x => `<path d="M${x} ${y + 6}c-11-7-6-15 0-9 6-6 11 2 0 9Z" fill="#f43f5e"/>`).join('')}${anim('opacity', '1;0.6;1', 0.6)}</g>`
  if (mood === 'curious') return open(l) + lids(x => (x < 50 ? '' : `M${x - 6} ${y}h12`))
  if (mood === 'sad') return `${both}${stroke(`M${l - 7} ${y - ry - 2}l12-4M${r + 7} ${y - ry - 2}l-12-4`, ink, 2)}<path d="M${l - 4} ${y + ry}q-4 7 0 8t0-8Z" fill="#38bdf8">${anim('opacity', '0;1;0', 1.4)}</path>`
  if (mood === 'typing') return `<g>${both}${move('translate', '-1.6 0;1.6 0;-1.6 0', 1.6)}</g>`
  if (mood === 'working') return `${both}${stroke(`M${l - 6} ${y - ry - 5}l11 3M${r + 6} ${y - ry - 5}l-11 3`, ink, 2.4)}`
  return `<g>${both}${anim('opacity', '1;1;1;1;1;1;1;1;1;1;1;1;1;1;0.1;1', 3.8)}</g>`
}

const mouth = (mood: Mood, y: number) => {
  const ink = '#9f1239'
  if (mood === 'happy' || mood === 'praised') return `<path d="M43 ${y - 2}q7 11 14 0Z" fill="${ink}"/>`
  if (mood === 'curious' || mood === 'working') return `<ellipse cx="50" cy="${y + 1}" rx="2.4" ry="2.8" fill="${ink}"/>`
  if (mood === 'sad') return stroke(`M45 ${y + 3}q5-5 10 0`, ink, 1.8)
  if (mood === 'error') return stroke(`M44 ${y + 2}q3-4 6 0t6 0`, ink, 1.8)
  if (mood === 'sleepy') return `<ellipse cx="50" cy="${y + 1}" rx="3" ry="1.2" fill="${ink}">${anim('ry', '1;1;6;6;1;1', 4)}</ellipse>`
  return stroke(`M45 ${y}q5 4 10 0`, ink, 1.8)
}

// ---- hair --------------------------------------------------------------

const hairColor = (base: string, age: Age) => (age === 'elder' ? '#e5e7eb' : age === 'middle' ? '#6b7280' : base)

// [behind the face, over the forehead]
const hair = (sex: Sex, age: Age, c: string, edge = '#00000055'): [string, string] => {
  const path = (d: string) => `<path d="${d}" fill="${c}" stroke="${edge}" stroke-width="1"/>`
  if (sex === 'female') {
    const fringe = path('M22 46Q20 14 50 13Q80 14 78 46Q70 32 62 28Q56 38 44 39Q48 34 48 30Q38 40 22 46Z')
    if (age === 'child') return [mirror(path('M24 30Q2 28 6 54Q8 70 16 72Q12 56 28 46Z')), fringe + mirror('<circle cx="23" cy="33" r="4.5" fill="#f43f5e"/>')]
    if (age === 'teen') return [path('M62 18Q96 12 92 50Q90 74 80 82Q84 56 70 40Z'), fringe + '<circle cx="72" cy="24" r="4.5" fill="#f43f5e"/>']
    if (age === 'adult') return [path('M20 42Q16 12 50 11Q84 12 80 42L86 84Q76 90 68 80L32 80Q24 90 14 84Z'), fringe]
    return [`<circle cx="50" cy="12" r="11" fill="${c}" stroke="${edge}"/>` + path('M21 44Q18 14 50 13Q82 14 79 44L76 60L24 60Z'), path('M23 42Q24 17 50 16Q76 17 77 42Q64 24 50 26Q36 24 23 42Z')]
  }
  if (age === 'child') return ['', path('M22 46Q18 12 50 12Q82 12 78 46Q74 30 66 34Q60 26 52 34Q44 26 36 34Q28 30 22 46Z')]
  if (age === 'teen') return ['', path('M22 48L18 28L27 30L26 14L40 21L48 6L55 19L70 9L70 22L84 22L77 30L80 48Q70 26 58 32L60 24Q46 38 30 33Z')]
  if (age === 'adult') return ['', path('M22 46Q16 12 48 12Q82 8 79 46Q74 28 66 25Q48 36 26 34Z')]
  if (age === 'middle') return ['', path('M23 46Q20 18 50 16Q80 18 77 46Q74 30 66 25Q58 21 56 27Q40 22 30 29Z')]
  return ['', mirror(path('M24 52Q16 38 25 27Q28 34 27 44Z')) + stroke('M40 21q10-4 20 0', c, 2)]
}

// Beard, moustache, glasses and lines that show the years.
const years = (sex: Sex, age: Age, c: string, mood: Mood) => {
  if (age !== 'middle' && age !== 'elder') return ''
  const lines = age === 'elder' ? stroke('M39 29q11-3 22 0M30 57l4 3M70 57l-4 3', '#b45309', 1) : ''
  const glasses = `<g fill="none" stroke="#475569" stroke-width="1.5"><circle cx="38" cy="49" r="9.5"/><circle cx="62" cy="49" r="9.5"/><path d="M47.500 49h5"/></g>`
  if (sex === 'female') return lines + glasses
  if (age === 'middle') return `<path d="M39 61q6-5 11 0q5-5 11 0q-5 4-11 1q-6 3-11-1Z" fill="${c}"/>`
  const beard = `<path d="M32 63Q34 92 50 96Q66 92 68 63Q60 74 50 70Q40 74 32 63Z" fill="${c}" stroke="#94a3b8" stroke-width="0.8"/><path d="M39 62q6-5 11 0q5-5 11 0q-5 4-11 1q-6 3-11-1Z" fill="#f8fafc"/>`
  return lines + beard + (mood === 'happy' || mood === 'praised' || mood === 'sleepy' ? mouth(mood, 66) : '')
}

type Look = {
  skin?: string
  hair: string
  iris: string
  style: EyeStyle
  /** drawn behind everything, under the face, and over everything */
  behind?: string
  under?: string
  over?: string
  /** no hair of their own showing (a hood, a helmet) */
  bald?: boolean
}

const human = (look: Look, sex: Sex, age: Age, mood: Mood) => {
  const tone = look.skin ?? '#ffdfc4'
  const color = hairColor(look.hair, age)
  const [back, front] = look.bald ? ['', ''] : hair(sex, age, color)
  const young = age === 'child' || look.style === 'chibi'
  const shape = young
    ? '<ellipse cx="50" cy="48" rx="29" ry="28"'
    : `<path d="M23 42Q24 18 50 18Q76 18 77 42Q77 62 66 71Q58 ${sex === 'male' ? 77 : 78} 50 ${sex === 'male' ? 77 : 78}Q42 78 34 71Q23 62 23 42Z"`
  const blush = young || sex === 'female' ? mirror('<ellipse cx="31" cy="60" rx="5" ry="2.8" fill="#fb7185" opacity="0.55"/>') : ''
  const lashes = sex === 'female' && look.style !== 'chibi' ? mirror(stroke('M31 44l-4-3', '#1f2937', 1.6)) : ''
  return `${look.behind ?? ''}${back}${mirror(`<circle cx="23" cy="50" r="5.5" fill="${tone}"/>`)}${shape} fill="${tone}" stroke="#c2410c55" stroke-width="1"/>
${look.under ?? ''}${blush}${eyes(mood, look.style, look.iris, young ? 51 : 49, 12)}${lashes}${mouth(mood, young ? 65 : 66)}${front}${years(sex, age, color, mood)}${look.over ?? ''}`
}

// ---- bodies ------------------------------------------------------------

const HALF: Record<Sex, Record<Age, number>> = {
  male: { child: 23, teen: 29, adult: 37, middle: 39, elder: 33 },
  female: { child: 22, teen: 25, adult: 27, middle: 30, elder: 27 },
}

// Shoulders of the right width for the gender and age, with a neck.
const trunk = (sex: Sex, age: Age, fill: string, tone = '#ffdfc4') => {
  const w = HALF[sex][age]
  const top = age === 'child' ? 76 : 72
  const shape =
    sex === 'female'
      ? `M${50 - w} 108L${50 - w + 8} 96Q${50 - w + 2} 84 ${50 - w + 8} ${top + 6}L43 ${top}H57L${50 + w - 8} ${top + 6}Q${50 + w - 2} 84 ${50 + w - 8} 96L${50 + w} 108Z`
      : `M${50 - w} 108L${50 - w + 2} 87Q${50 - w + 3} 78 ${50 - w + 15} 76L42 ${top}H58L${50 + w - 15} 76Q${50 + w - 3} 78 ${50 + w - 2} 87L${50 + w} 108Z`
  return `<rect x="44" y="58" width="12" height="${top - 50}" fill="${tone}"/><path d="${shape}" fill="${fill}" stroke="#00000055" stroke-width="1.2" stroke-linejoin="round"/>`
}

const person = (theme: string, lean: Sex, look: (sex: Sex, age: Age, mood: Mood) => Look, body: Person['body']): Person => ({
  theme,
  lean,
  head: (sex, age, mood) => human(look(sex, age, mood), sex, age, mood),
  body,
})

const collarV = (color: string) => `<path d="M40 72L50 90 60 72Z" fill="${color}"/>`

// ---- chibi -------------------------------------------------------------

const small = (body: Person['body']): Person['body'] => (sex, age, mood) => `<g transform="translate(9 17) scale(0.82)">${body(sex, age, mood)}</g>`

const hoodie = (name: string, color: string, inner: string, ears: string, lean: Sex) =>
  person(
    'chibi',
    lean,
    () => ({
      hair: name === 'bunny' ? '#f9a8d4' : '#92400e',
      iris: name === 'bunny' ? '#db2777' : '#78350f',
      style: 'chibi',
      behind: ears + `<circle cx="50" cy="46" r="38" fill="${color}" stroke="#00000044"/><circle cx="50" cy="48" r="32" fill="${inner}"/>`,
    }),
    small((sex, age) => `${trunk(sex, age, color)}<circle cx="44" cy="88" r="3" fill="${inner}"/><circle cx="56" cy="88" r="3" fill="${inner}"/>`),
  )

const bunny = hoodie('bunny', '#fbcfe8', '#fdf2f8', mirror('<ellipse cx="28" cy="10" rx="9" ry="20" fill="#fbcfe8" stroke="#db2777" transform="rotate(-18 28 10)"/>'), 'female')
const panda = hoodie('panda', '#f8fafc', '#1f2937', mirror('<circle cx="21" cy="16" r="12" fill="#1f2937"/>'), 'male')
const chef = person(
  'chibi',
  'male',
  () => ({ hair: '#b45309', iris: '#15803d', style: 'chibi', over: '<path d="M28 26V14Q16 10 26 2q6-4 12 0q12-12 24 0q6-4 12 0q10 8-2 12v12Z" fill="#fff" stroke="#94a3b8"/>' }),
  small((sex, age) => `${trunk(sex, age, '#f8fafc')}<path d="M38 74l12 9 12-9-4 14H42Z" fill="#dc2626"/><circle cx="44" cy="94" r="2.200" fill="#334155"/><circle cx="56" cy="94" r="2.200" fill="#334155"/>`),
)

// ---- superhero ---------------------------------------------------------

const cape = (color: string): string => `<path d="M26 70Q4 90 4 110H96Q96 90 74 70Z" fill="${color}" stroke="#00000055"/>`
const domino = (color: string) => `<path d="M23 44Q36 34 47 43h6Q64 34 77 44Q76 60 63 59Q55 58 52 50h-4Q45 58 37 59Q24 60 23 44Z" fill="${color}"/>`
const suit = (fill: string, capeColor: string, emblem: string): Person['body'] => (sex, age) => `${cape(capeColor)}${trunk(sex, age, fill)}${emblem}`

const comet = person(
  'superhero',
  'male',
  () => ({ hair: '#111827', iris: '#2563eb', style: 'hero', under: domino('#dc2626') }),
  suit('#1d4ed8', '#dc2626', '<path d="M50 80l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" fill="#facc15"/>'),
)

const volt = person(
  'superhero',
  'female',
  () => ({
    hair: '#facc15',
    iris: '#0891b2',
    style: 'hero',
    under: domino('#0e7490'),
    over: mirror('<path d="M22 40L4 24l12 4L8 10l20 20Z" fill="#facc15" stroke="#a16207"/>'),
  }),
  suit('#0891b2', '#7c3aed', '<path d="M54 78L42 94h8l-4 14 14-19h-8Z" fill="#fde047"/>'),
)

const shade = person(
  'superhero',
  'male',
  () => ({
    hair: '#111827',
    iris: '#a3e635',
    style: 'hero',
    bald: true,
    behind: '<path d="M14 60Q10 4 50 2t36 58l-8 18H22Z" fill="#312e81" stroke="#1e1b4b"/>',
    under: domino('#1e1b4b'),
    over: '<path d="M22 40Q24 14 50 14t28 26Q66 28 50 28T22 40Z" fill="#312e81"/>',
  }),
  suit('#312e81', '#1e1b4b', '<circle cx="50" cy="90" r="8" fill="#a3e635"/><path d="M50 84a7 7 0 1 0 6 10 6 6 0 1 1-6-10Z" fill="#312e81"/>'),
)

// ---- retro game --------------------------------------------------------

// 16 x 16 pixel portraits. H helmet/hat, h its shade, s skin, r hair, . empty
const PIXELS: Record<string, string[]> = {
  knight: ['......RR........', '.....RRRR.......', '....HHHHHHHH....', '...HHHHHHHHHH...', '..HHhhhhhhhhHH..', '..HHrrrrrrrrHH..', '..Hrssssssssrh..', '..Hsssssssssh...', '..HssssssssssH..', '..Hsssssssssh...', '..HHssssssssHH..', '...HssssssssH...', '...HHssssssHH...', '....HHHHHHHH....'],
  wizard: ['.......HH.......', '......HHHH......', '.....HHYHHH.....', '.....HHHHHH.....', '....HHHHHHHH....', '.hhhhhhhhhhhhhh.', '...rssssssssr...', '..rrssssssssrr..', '..rrssssssssrr..', '..rrssssssssrr..', '..rrssssssssrr..', '...rssssssssr...', '....ssssssss....', '.....ssssss.....'],
  rogue: ['................', '.....HHHHHH.....', '....HHHHHHHH....', '...HHHHHHHHHH...', '..HHHrrrrrrHHH..', '..HHrrssssrrHH..', '..HHssssssssHH..', '..HHssssssssHH..', '..HHssssssssHH..', '..HHhhhhhhhhHH..', '..HHhhhhhhhhHH..', '...HhhhhhhhhH...', '....HhhhhhhH....', '.....HHHHHH.....'],
}

const pixel = (x: number, y: number, fill: string, w = 1, h = 1) => `<rect x="${x * 6 + 2}" y="${y * 6 + 1}" width="${w * 6 + 0.3}" height="${h * 6 + 0.3}" fill="${fill}"/>`

const pixelFace = (mood: Mood) => {
  const ink = '#111827'
  const at = (x: number) => {
    if (mood === 'happy') return pixel(x, 7, ink, 2) + pixel(x - 0.5, 8, ink) + pixel(x + 1.5, 8, ink)
    if (mood === 'sleepy') return pixel(x, 8, ink, 2)
    if (mood === 'error') return pixel(x, 7, '#dc2626') + pixel(x + 1, 8, '#dc2626') + pixel(x + 1, 7, '#dc2626') + pixel(x, 8, '#dc2626')
    if (mood === 'praised') return pixel(x, 7, '#f43f5e', 2) + pixel(x + 0.5, 8, '#f43f5e')
    if (mood === 'sad') return pixel(x + 0.5, 8, ink) + pixel(x + 0.5, 9, '#38bdf8')
    if (mood === 'curious' && x > 8) return pixel(x, 8, ink, 2)
    return `<g>${pixel(x + 0.5, 7, ink, 1, 2)}${pixel(x + 0.5, 7, '#fff', 0.45, 0.45)}${anim('opacity', '1;1;1;1;1;1;1;1;1;1;1;1;1;1;0.1;1', mood === 'working' ? 0.5 : 3.4)}</g>`
  }
  const lips =
    mood === 'happy' || mood === 'praised'
      ? pixel(6.5, 10, '#9f1239', 3) + pixel(7, 11, '#9f1239', 2)
      : mood === 'sad' || mood === 'error'
        ? pixel(7, 10, '#9f1239', 2) + pixel(6, 11, '#9f1239') + pixel(9, 11, '#9f1239')
        : mood === 'sleepy' || mood === 'curious' || mood === 'working'
          ? pixel(7.5, 10, '#9f1239', 1, 1.5)
          : pixel(7, 10.5, '#9f1239', 2, 0.6)
  return at(4.5) + at(9.5) + lips
}

const retro = (name: string, hat: string, shade: string, lean: Sex): Person => ({
  theme: 'retrogame',
  lean,
  head: (sex, age, mood) => {
    const fill: Record<string, string> = { H: hat, h: shade, s: '#ffd1a8', r: hairColor(sex === 'female' ? '#db2777' : '#7c2d12', age), R: '#dc2626', Y: '#fde047' }
    const grid = PIXELS[name]!.map((row, y) => [...row].map((c, x) => (c === '.' ? '' : pixel(x, y, fill[c]!))).join('')).join('')
    const her = sex === 'female' ? pixel(1, 6, fill.r!, 1, 6) + pixel(14, 6, fill.r!, 1, 6) + pixel(12, 3, '#f472b6', 2) + pixel(13, 2, '#f472b6') : ''
    const old = age === 'elder' && sex === 'male' ? pixel(5, 11, '#e5e7eb', 6) + pixel(6, 12, '#e5e7eb', 4) + pixel(7, 13, '#e5e7eb', 2) : ''
    const middle = age === 'middle' && sex === 'male' ? pixel(6, 9.5, '#4b5563', 4, 0.6) : ''
    const specs = (age === 'elder' || age === 'middle') && sex === 'female' ? `<path d="M26 43h20v16H26ZM56 43h20v16H56ZM46 48h10" fill="none" stroke="#475569" stroke-width="2"/>` : ''
    return `<g shape-rendering="crispEdges">${grid}${her}${pixelFace(mood)}${old}${middle}${specs}</g>`
  },
  body: (sex, age) => {
    const w = Math.round(HALF[sex][age] / 6)
    const top = age === 'child' ? 13 : 12
    return `<g shape-rendering="crispEdges">${pixel(7, 10, '#ffd1a8', 2, 3)}${pixel(8 - w + 1, top, hat, 2 * w - 2, 1)}${pixel(8 - w, top + 1, hat, 2 * w, 5)}${pixel(7, top, shade, 2, 6)}${pixel(8 - w, top + 3, '#111827', 2 * w)}${pixel(7, top + 3, '#fde047', 2)}</g>`
  },
})

// ---- aliens (no gender, no age) ----------------------------------------

const bigEyes = (mood: Mood, color: string, y: number, gap: number, r: number) => {
  const at = [50 - gap, 50 + gap]
  if (mood === 'happy' || mood === 'sleepy') return stroke(at.map(x => `M${x - r} ${y + 2}q${r} ${mood === 'happy' ? -r : r} ${2 * r} 0`).join(''), color, 3.4)
  if (mood === 'error') return stroke(at.map(x => `M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10`).join(''), '#f43f5e', 3.4)
  if (mood === 'praised') return at.map(x => `<path d="M${x} ${y + 8}c-14-9-8-20 0-12 8-8 14 3 0 12Z" fill="#f43f5e"/>`).join('')
  const eye = (x: number, h: number) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="#0b1020" stroke="${color}" stroke-width="1.5"/><circle cx="${x - r / 3}" cy="${y - h / 3}" r="${r / 3.5}" fill="#fff"/><circle cx="${x + r / 4}" cy="${y + h / 3}" r="${r / 7}" fill="#fff"/>`
  const both = at.map((x, i) => eye(x, mood === 'curious' && i === 1 ? r / 2.5 : r * 1.2)).join('')
  const tear = mood === 'sad' ? `<path d="M${at[0]} ${y + r}q-4 8 0 9t0-9Z" fill="#7dd3fc">${anim('opacity', '0;1;0', 1.4)}</path>` : ''
  return `<g>${both}${mood === 'typing' ? move('translate', '-2 0;2 0;-2 0', 1.6) : anim('opacity', '1;1;1;1;1;1;1;1;1;1;1;1;1;1;0.1;1', mood === 'working' ? 0.6 : 4)}</g>${tear}`
}

const alien = (head: (mood: Mood) => string, body: (mood: Mood) => string): Person => ({ theme: 'alien', lean: 'male', head: (_s, _a, mood) => head(mood), body: (_s, _a, mood) => body(mood) })

const grey = alien(
  mood => `<path d="M50 6Q88 8 86 40Q82 66 50 80Q18 66 14 40Q12 8 50 6Z" fill="#a7f3d0" stroke="#047857" stroke-width="1.5"/>${bigEyes(mood, '#047857', 46, 17, 11)}${mouth(mood, 68)}`,
  () => '<path d="M32 108L36 80Q50 72 64 80L68 108Z" fill="#94a3b8" stroke="#475569"/><circle cx="50" cy="90" r="5" fill="#22d3ee"/>',
)
const octo = alien(
  mood => `<path d="M16 44Q16 8 50 8t34 36Q84 66 68 70H32Q16 66 16 44Z" fill="#c084fc" stroke="#6b21a8" stroke-width="1.5"/>${[26, 38, 50, 62, 74].map((x, i) => `<path d="M${x} 66q${i % 2 ? 8 : -8} 12 0 22t${i % 2 ? -4 : 4} 14" fill="none" stroke="#c084fc" stroke-width="8" stroke-linecap="round">${anim('stroke-width', '8;6.5;8', 1.6 + i * 0.2)}</path>`).join('')}<g fill="#e9d5ff"><circle cx="34" cy="20" r="4"/><circle cx="62" cy="16" r="2.500"/><circle cx="72" cy="28" r="3"/></g>${bigEyes(mood, '#581c87', 42, 14, 9)}${mouth(mood, 60)}`,
  () => '',
)
const blob = alien(
  mood => `<g><path d="M14 72Q8 24 50 18t36 54Q88 92 68 90Q58 98 46 91Q28 98 26 90Q10 90 14 72Z" fill="#a3e635" stroke="#3f6212" stroke-width="1.5" opacity="0.95"/><path d="M50 18V8" stroke="#3f6212" stroke-width="3"/><circle cx="50" cy="7" r="5" fill="#f472b6">${anim('opacity', '1;0.4;1', 1.2)}</circle>${bigEyes(mood, '#365314', 52, 15, 9)}${mouth(mood, 72)}${move('scale', '1 1;1.02 0.98;1 1', 2)}</g>`,
  () => '',
)
const crystal = alien(
  mood => `<path d="M50 2L74 22 84 52 66 78H34L16 52 26 22Z" fill="#38bdf8" stroke="#075985" stroke-width="1.5"/><path d="M50 2L40 30 16 52M50 2l10 28 24 22M40 30h20L66 78M40 30L34 78" fill="none" stroke="#bae6fd" stroke-width="1.2"/>${bigEyes(mood, '#075985', 46, 13, 8)}${mouth(mood, 63)}`,
  () => '<path d="M28 108L40 78h20l12 30Z" fill="#0ea5e9" stroke="#075985"/><path d="M14 96l12-16 6 18ZM86 96L74 80l-6 18Z" fill="#7dd3fc"/>',
)

export const PEOPLE: Record<string, Person> = {
  bunny, panda, chef,
  comet, volt, shade,
  knight: retro('knight', '#94a3b8', '#64748b', 'male'),
  wizard: retro('wizard', '#4f46e5', '#312e81', 'female'),
  rogue: retro('rogue', '#15803d', '#14532d', 'male'),
  grey, octo, blob, crystal,
}
