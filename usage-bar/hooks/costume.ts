// A mascot is a head (skins.ts) on a body built here. Each body is cut for the
// gender and the occasion; nothing is laid over another set of clothes.
// Bodies are drawn in a 100 x 106 box, heads sit on top at 82% size.
import { EXTRA_FACES, EXTRA_LIVERY } from './extra'
import { anim } from './skins'
import type { Mood } from '../types'

export type Gender = 'male' | 'female' | 'neutral'

// [armor, accent] of each mascot's everyday body.
const LIVERY: Record<string, [string, string]> = {
  scout: ['#475569', '#0d9488'], titan: ['#4b5563', '#f59e0b'], sentinel: ['#1e293b', '#64748b'],
  'mecha-girl': ['#be185d', '#f9a8d4'], 'mecha-boy': ['#1d4ed8', '#60a5fa'], mochi: ['#f9a8d4', '#fff1f7'],
  dog: ['#7c4a21', '#d9a066'], cat: ['#475569', '#cbd5e1'], hamster: ['#b45309', '#fcd9a0'], rabbit: ['#be7ca0', '#f1f5f9'],
  bear: ['#5b3a0a', '#a16207'], wolf: ['#334155', '#94a3b8'], fox: ['#9a3412', '#fb923c'], rat: ['#334155', '#94a3b8'],
  buffalo: ['#1e293b', '#64748b'], tiger: ['#431407', '#fb923c'], dragon: ['#065f46', '#34d399'], snake: ['#365314', '#84cc16'],
  horse: ['#451a03', '#b45309'], goat: ['#57534e', '#d6d3d1'], monkey: ['#451a03', '#b45309'], rooster: ['#991b1b', '#f87171'],
  pig: ['#9d174d', '#f9a8d4'],
}

// Where each face sits, for lashes and brows: [eye height, eye distance from the middle].
const FACES: Record<string, [number, number]> = { scout: [49, 12], titan: [44, 14], sentinel: [49, 12], mochi: [49, 12], 'mecha-girl': [48, 12], 'mecha-boy': [48, 12] }

const mirror = (left: string) => `${left}<g transform="translate(100 0) scale(-1 1)">${left}</g>`

const blossom = (x: number, y: number, size: number, petal: string) =>
  `<g transform="translate(${x} ${y}) scale(${size})">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="-2.6" rx="1.9" ry="2.6" fill="${petal}" transform="rotate(${a})"/>`).join('')}<circle r="1.2" fill="#b45309"/></g>`

// ---- on the head -------------------------------------------------------

// Lashes and a flower for her, straight brows for him.
export const face = (gender: Gender, skin: string) => {
  const [y, gap] = FACES[skin] ?? EXTRA_FACES[skin] ?? [46, 12]
  const x = 50 - gap
  if (gender === 'female')
    return `${mirror(`<path d="M${x - 5} ${y - 5}l-4-3M${x - 2} ${y - 7}l-2-4M${x + 2} ${y - 8}v-4" fill="none" stroke="#f9a8d4" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="${x - 7}" cy="${y + 9}" rx="4.5" ry="2.4" fill="#fb7185" opacity="0.75"/>`)}${blossom(18, 28, 1.7, '#f9a8d4')}`
  if (gender === 'male') return mirror(`<path d="M${x - 6} ${y - 11}L${x + 5} ${y - 9}" stroke="#bae6fd" stroke-width="2.8" stroke-linecap="round"/>`)
  return ''
}

// Khan dong: the pleated band men wear, its folds meeting in a V above the forehead.
const khanDong = `
<path d="M23 31L22 13Q34 5 50 5t28 8L77 31Q64 22 50 22T23 31Z" fill="#b30f1a" stroke="#6d080f" stroke-width="1.2"/>
<ellipse cx="50" cy="11" rx="24" ry="5" fill="#7a0a12"/>
<path d="M23 15Q39 12 50 21Q61 12 77 15M23 20Q38 16 50 22Q62 16 77 20M23 25Q37 20 50 22Q63 20 77 25" fill="none" stroke="#f2555f" stroke-width="1.1"/>
<path d="M22 13Q34 19 50 19t28-6" fill="none" stroke="#fcd34d" stroke-width="1.2"/>`

// The broad round headdress women wear with ao dai, a ring standing around the head.
const headRing = `
<path fill-rule="evenodd" d="M13 37C8 6 28-4 50-4s42 10 37 41L74 31C74 16 64 12 50 12S26 16 26 31Z" fill="#d0101c" stroke="#8a0b13" stroke-width="1.2"/>
<path d="M17 32C14 8 31 1 50 1s36 7 33 31M21 31C20 13 33 7 50 7s30 6 29 24" fill="none" stroke="#fcd34d" stroke-width="1.2"/>
${blossom(50, 4, 1.5, '#fde047')}${blossom(25, 14, 1.1, '#fbcfe8')}${blossom(75, 14, 1.1, '#fbcfe8')}`

const santaHat = `
<path d="M27 21Q36-4 62 3q17 6 24 25L70 18l4 5Z" fill="#d61f2c" stroke="#8f1119" stroke-width="1"/>
<rect x="24" y="17" width="52" height="10" rx="5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
<circle cx="86" cy="29" r="6.500" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>`

const partyHat = `
<g transform="rotate(12 56 20)"><path d="M42 23L56-2l14 25Z" fill="#2563eb"/><path d="M47 15l16-3 3 6-22 4ZM53 4l6-1 1 3-8 1Z" fill="#fde047"/><rect x="40" y="21" width="32" height="5" rx="2.500" fill="#f472b6"/><circle cx="56" cy="-1" r="4" fill="#f472b6"/></g>`

const tiara = `
<path d="M28 23L30 8l10 9 10-15 10 15 10-9 2 15q-22-7-44 0Z" fill="#fde047" stroke="#b45309" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="50" cy="15" r="3" fill="#f472b6"/><circle cx="37" cy="18" r="2" fill="#38bdf8"/><circle cx="63" cy="18" r="2" fill="#38bdf8"/>`

const HATS: Record<string, { male: string; female: string }> = {
  tet: { male: khanDong, female: headRing },
  noel: { male: santaHat, female: santaHat },
  newyear: { male: partyHat, female: tiara },
}

export const headwear = (gender: Gender, fx: string) => HATS[fx]?.[gender === 'female' ? 'female' : 'male'] ?? ''

// ---- the body ----------------------------------------------------------

// Broad square shoulders for him; narrow sloping ones, a waist and a flare for
// her, with slim arms of their own.
const MALE = 'M13 106L15 86Q16 76 30 74L42 71H58L70 74Q84 76 85 86L87 106Z'
const FEMALE = 'M43 71H57L63 74Q69 77 66 85Q61 91 64 96L72 106H28L36 96Q39 91 34 85Q31 77 37 74Z'
const NEUTRAL = 'M21 106L23 87Q25 77 37 74L43 71H57L63 74Q75 77 77 87L79 106Z'

const torso = (gender: Gender, fill: string, edge: string) => {
  const line = `fill="${fill}" stroke="${edge}" stroke-width="1.2" stroke-linejoin="round"`
  if (gender === 'female')
    return `${mirror(`<path d="M36 74Q27 77 25 87L23 101h6l4-14 4-6Z" ${line}/><circle cx="26" cy="103" r="3" fill="#cbd5e1"/>`)}<path d="${FEMALE}" ${line}/>`
  if (gender === 'male') return `<path d="${MALE}" ${line}/><path d="M28 87L27 106M72 87L73 106" fill="none" stroke="${edge}" stroke-width="1.4"/>`
  return `<path d="${NEUTRAL}" ${line}/><path d="M32 88L31 106M68 88L69 106" fill="none" stroke="${edge}" stroke-width="1.2"/>`
}

const neck = (gender: Gender) => {
  const [x, w] = gender === 'female' ? [45, 10] : gender === 'male' ? [41, 18] : [43, 14]
  return `<rect x="${x}" y="58" width="${w}" height="16" fill="#475569"/><path d="M${x} 66h${w}M${x} 70h${w}" stroke="#1e293b"/>`
}

const armor = (skin: string, gender: Gender, color: string, mood: Mood) => {
  const [main, accent] = LIVERY[skin] ?? EXTRA_LIVERY[skin] ?? LIVERY.scout!
  const core = `<circle cx="50" cy="${gender === 'female' ? 86 : 91}" r="4" fill="${color}">${anim('opacity', '1;0.3;1', mood === 'working' ? 0.4 : 2)}</circle>`
  const trim =
    gender === 'male'
      ? `${mirror(`<path d="M17 85q2-8 14-9l5 9Z" fill="${accent}"/>`)}<path d="M36 80h28l-5 18H41Z" fill="${accent}" opacity="0.55"/><path d="M46 72h8l-2 4 3 7-5 4-5-4 3-7Z" fill="#2563eb" stroke="#bfdbfe" stroke-width="0.8"/>`
      : gender === 'female'
        ? `<path d="M44 72l6 8 6-8Z" fill="${accent}"/><path d="M36 95h28l2 4H34Z" fill="${accent}"/><path d="M50 97l-8-4v8ZM50 97l8-4v8Z" fill="#ec4899" stroke="#fbcfe8" stroke-width="0.8"/>`
        : mirror(`<path d="M26 82l11-5 3 13-11 5Z" fill="${accent}"/>`)
  return torso(gender, main, accent) + trim + core
}

// Ao dai: high standing collar, the flap buttoned from the throat to the underarm
// and down the side; silk trousers show under the side slits.
const aoDai = (gender: Gender) => {
  const isHer = gender === 'female'
  const flap = isHer ? 'M50 77Q53 85 63 85Q59 92 64 98L69 106' : 'M50 77Q56 87 72 86L73 106'
  const buttons: [number, number][] = isHer ? [[50, 78], [55, 83.5], [62, 85], [62, 94]] : [[50, 78], [56, 84], [66, 86.5], [72, 88], [72.5, 97]]
  const slit = isHer ? mirror('<path d="M32 106l6-9 1 9Z" fill="#fef3c7"/>') : mirror('<path d="M26 106l2-10 3 10Z" fill="#fef3c7"/>')
  const medallions: [number, number][] = [[36, 87], [46, 98], [60, 97]]
  const pattern = isHer
    ? blossom(42, 93, 1.2, '#fde047') + blossom(49, 101, 0.9, '#fbcfe8') + blossom(57, 97, 0.8, '#fde047')
    : medallions.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="none" stroke="#fbbf24" stroke-width="1"/><path d="M${x - 2} ${y}h4M${x} ${y - 2}v4" stroke="#fbbf24" stroke-width="1"/>`).join('')
  const collar = isHer ? 'M44 68h12l1 8q-7 4-14 0Z' : 'M41 68h18l1 8q-10 4-20 0Z'
  return `${torso(gender, '#d0101c', '#8a0b13')}${slit}<path d="${flap}" fill="none" stroke="#fcd34d" stroke-width="1.5"/>${pattern}
<path d="${collar}" fill="#d0101c" stroke="#fcd34d" stroke-width="1.3"/><path d="M50 69v8" stroke="#8a0b13" stroke-width="0.8"/>
${buttons.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fef08a" stroke="#b45309" stroke-width="0.6"/>`).join('')}`
}

const santa = (gender: Gender) =>
  gender === 'female'
    ? `${torso(gender, '#e11d48', '#9f1239')}
<path d="M29 103q21 6 42 0l1 3H28Z" fill="#f8fafc"/><path d="M36 96h28l1 3H35Z" fill="#15803d"/>
<path d="M36 73Q50 86 64 73L68 79Q50 95 32 79Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8"/>
<path d="M50 85l-8-4v9ZM50 85l8-4v9Z" fill="#15803d"/><circle cx="50" cy="85" r="2.6" fill="#fde047"/>`
    : `${torso(gender, '#c81e2b', '#8f1119')}
<path d="M45 73h10l1 33H44Z" fill="#f8fafc"/><path d="M15 95h70v7H15Z" fill="#111827"/><rect x="44" y="93.500" width="12" height="10" rx="1.500" fill="none" stroke="#fbbf24" stroke-width="2.4"/>
<path d="M35 72q15 12 30 0l-3-3q-12 7-24 0Z" fill="#f8fafc"/><circle cx="50" cy="84" r="1.8" fill="#111827"/>`

const party = (gender: Gender) =>
  gender === 'female'
    ? `${torso(gender, '#7e22ce', '#581c87')}
<path d="M40 74q10 10 20 0" fill="none" stroke="#f8fafc" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="0.1 4"/>
<path d="M36 94q14 5 28 0l1 4q-15 6-30 0Z" fill="#fde047"/>
<g fill="#f5d0fe"><circle cx="43" cy="86" r="1"/><circle cx="56" cy="89" r="1"/><circle cx="46" cy="103" r="1"/><circle cx="60" cy="101" r="1"/><circle cx="38" cy="102" r="1"/></g>`
    : `${torso(gender, '#1e293b', '#475569')}
<path d="M39 72L50 97 61 72Z" fill="#f8fafc"/><path d="M39 72l-6 7 17 20ZM61 72l6 7-17 20Z" fill="#334155"/>
<path d="M50 77l-9-5v10ZM50 77l9-5v10Z" fill="#7c3aed" stroke="#c4b5fd" stroke-width="0.8"/><circle cx="50" cy="77" r="2.600" fill="#fde047"/>
<circle cx="50" cy="101" r="1.6" fill="#fde047"/>`

const OUTFITS: Record<string, (gender: Gender) => string> = { tet: aoDai, noel: santa, newyear: party }

export const holiday = (gender: Gender, fx: string, tone: string) => {
  const outfit = OUTFITS[fx]
  if (!outfit) return ''
  const cut: Gender = gender === 'female' ? 'female' : 'male'
  const flesh = (neck(cut) + outfit(cut)).replace('fill="#475569"', `fill="${tone}"`).replace('stroke="#1e293b"', `stroke="${tone}"`).replaceAll('r="3" fill="#cbd5e1"', `r="3" fill="${tone}"`)
  return cut === 'female' ? `<g transform="translate(-8 0) scale(1.16 1)">${flesh}</g>` : flesh
}

export const body = (skin: string, gender: Gender, fx: string, color: string, mood: Mood) => {
  const outfit = OUTFITS[fx]
  // holiday clothes come in two cuts; neutral wears the straight one
  const cut: Gender = gender === 'female' ? 'female' : 'male'
  const drawn = outfit ? neck(cut) + outfit(cut) : neck(gender) + armor(skin, gender, color, mood)
  // her build stays narrower than his, without looking frail under the head
  return gender === 'female' ? `<g transform="translate(-8 0) scale(1.16 1)">${drawn}</g>` : drawn
}
