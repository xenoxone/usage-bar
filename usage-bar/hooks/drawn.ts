// Our own anime and donghua characters, cel-shaded. Each is drawn whole (head and
// shoulders) in 200 x 200 and shown in the usual head box. Children and teens are
// drawn plainly; the more glamorous touches are for grown-ups only.
import { ARENA } from './arena'
import type { Age, Person, Sex } from './people'
import type { Mood } from '../types'

const loop = 'repeatCount="indefinite"'
const animate = (attr: string, values: string, dur: number) => `<animate attributeName="${attr}" values="${values}" dur="${dur}s" ${loop}/>`
const grad = (id: string, stops: string[], x2 = 0) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="1">${stops.map((c, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
const line = (d: string, color: string, width: number) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`
const shape = (d: string, fill: string, edge = '', width = 1.4) => `<path d="${d}" fill="${fill}"${edge ? ` stroke="${edge}" stroke-width="${width}" stroke-linejoin="round"` : ''}/>`
const both = (s: string) => `${s}<g transform="translate(200 0) scale(-1 1)">${s}</g>`
const heart = (x: number, y: number) => `<path d="M${x} ${y + 7}c-13-8-7-17 0-10 7-7 13 2 0 10Z" fill="#ff4d7d"/>`

const EDGE = '#22101f'
const SKIN = '#fde4da'
const SHADE = '#e3adb4'

type Palette = { hair: [string, string, string]; iris: [string, string, string]; shine: string }
type Spec = {
  theme: 'anime' | 'donghua'
  lean: Sex
  palette: Record<Sex, Palette>
  /** how the hair is worn */
  style: Record<Sex, 'flow' | 'twin' | 'high' | 'side' | 'spiky' | 'swept' | 'tied'>
  clothes: (sex: Sex) => string
  /** drawn behind everything, and over the hair */
  back?: (sex: Sex) => string
  extra?: (sex: Sex, grown: boolean) => string
}

// ---- face --------------------------------------------------------------

type Face = { young: boolean; her: boolean; grown: boolean }

const eye = (x: number, open: number, look: number, f: Face, mirror: boolean) => {
  const y = 101
  const w = f.young ? 17 : 18
  const h = (f.young ? 12 : f.her ? 9.5 : 7) * open
  const s = mirror ? -1 : 1
  // p() measures from the eye's centre towards the outer corner
  const p = (dx: number, dy: number) => `${x - s * dx} ${y + dy}`
  const id = `eye${mirror ? 'r' : 'l'}${Math.round(h * 10)}`
  const outline = `M${p(w, -1)}Q${p(6, -h - 3)} ${p(-6, -h)}Q${p(-13, -h * 0.5)} ${p(-w, 3)}Q${p(-9, h)} ${p(2, h)}Q${p(13, h * 0.8)} ${p(w, -1)}Z`
  const rx = f.young ? 9.5 : f.her ? 8.6 : 6.8
  const lash = f.her ? 1 : 0.6
  return `<clipPath id="${id}"><path d="${outline}"/></clipPath>${shape(outline, '#f8f9ff')}
<g clip-path="url(#${id})"><ellipse cx="${x + look}" cy="${y}" rx="${rx}" ry="${rx + 2}" fill="url(#iris)" stroke="${EDGE}" stroke-width="1.2"/><ellipse cx="${x + look}" cy="${y}" rx="${rx * 0.36}" ry="${rx * 0.56}" fill="#14081c"/></g>
<circle cx="${x + look - 3.5}" cy="${y - 4}" r="${f.young ? 3.4 : 2.5}" fill="#fff"/><circle cx="${x + look + 3.5}" cy="${y + 4}" r="1.4" fill="#fff"/>
${shape(`M${p(w + 3, -4)}Q${p(6, -h - 7 * lash)} ${p(-6, -h - 3 * lash)}Q${p(-14, -h * 0.6)} ${p(-w - 2, 3)}Q${p(-10, -h + 1)} ${p(-1, -h + 1)}Q${p(9, -h - 1)} ${p(w - 1, 0)}Z`, EDGE)}
${f.young ? '' : line(`M${p(-9, -h - 7)}Q${p(3, -h - 9)} ${p(14, -h - 4)}`, '#a5626c', 1.1)}${line(`M${p(-12, h + 1)}Q${p(0, h + 3)} ${p(10, h)}`, '#9a5466', 0.9)}${f.her && f.grown ? line(`M${p(w, -3)}l${-s * 7} -5M${p(w - 1, 0)}l${-s * 8} -1`, EDGE, 1.7) : ''}`
}

const eyes = (mood: Mood, f: Face) => {
  const y = 101
  const pair = (draw: (x: number, s: number) => string) => draw(77, 1) + draw(123, -1)
  const closed = (bend: number) => pair(x => line(`M${x - 15} ${y + (bend < 0 ? 3 : 0)}q15 ${bend} 30 0`, EDGE, 3.2))
  if (mood === 'happy') return closed(-14)
  if (mood === 'sleepy') return closed(9)
  if (mood === 'error') return pair(x => line(`M${x - 8} ${y - 7}l16 13M${x + 8} ${y - 7}l-16 13`, '#dc2626', 3.2))
  const open = mood === 'working' ? 0.66 : mood === 'sad' ? 0.82 : f.grown && f.her && mood === 'idle' ? 0.84 : 1
  const look = mood === 'typing' ? 3 : mood === 'curious' ? -3 : 0
  const two = eye(77, open, look, f, false) + eye(123, open, look, f, true)
  if (mood === 'praised') return `${two}<g>${heart(77, y - 4)}${heart(123, y - 4)}${animate('opacity', '1;0.55;1', 0.7)}</g>`
  const tear = mood === 'sad' ? `<path d="M64 ${y + 10}q-5 10 0 12q5-2 0-12Z" fill="#9bdcff">${animate('opacity', '0;1;1;0', 1.8)}</path>` : ''
  const blink = mood === 'idle' ? `<g opacity="0">${pair(x => `<rect x="${x - 21}" y="${y - 19}" width="42" height="34" fill="${SKIN}"/>${line(`M${x - 15} ${y}q15 8 30 0`, EDGE, 3)}`)}<animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;0.9;0.93;0.96;1" dur="4.2s" repeatCount="indefinite"/></g>` : ''
  return two + tear + blink
}

const brows = (mood: Mood, color: string, f: Face) => {
  const y = f.young ? 78 : 82
  const width = f.her ? 2 : 3.6
  if (mood === 'sad') return both(line(`M62 ${y + 1}Q75 ${y - 2} 90 ${y - 8}`, color, width))
  if (mood === 'working' || mood === 'error') return both(line(`M60 ${y - 5}Q75 ${y - 4} 91 ${y + 5}`, color, width))
  if (mood === 'curious') return line(`M60 ${y - 1}Q74 ${y - 7} 90 ${y - 2}`, color, width) + line(`M140 ${y - 7}Q126 ${y - 17} 110 ${y - 9}`, color, width)
  if (mood === 'happy' || mood === 'praised') return both(line(`M60 ${y - 4}Q75 ${y - 10} 90 ${y - 3}`, color, width))
  return both(line(`M60 ${y - 2}Q75 ${y - 7} 91 ${y + (f.her ? 0 : 2)}`, color, width))
}

const mouth = (mood: Mood, f: Face) => {
  const y = f.young ? 130 : 132
  const lip = f.her && f.grown ? '#a8153a' : '#8c3a4c'
  const inner = '#8a1f38'
  if (mood === 'happy' || mood === 'praised') return shape(`M89 ${y - 2}Q100 ${y + 1} 111 ${y - 2}Q107 ${y + 10} 100 ${y + 10}Q93 ${y + 10} 89 ${y - 2}Z`, inner, lip, 1.2)
  if (mood === 'sad') return line(`M92 ${y + 4}Q100 ${y - 2} 108 ${y + 4}`, lip, 2)
  if (mood === 'error') return line(`M91 ${y + 2}q4.500-5 9 0t9 0`, lip, 1.8)
  if (mood === 'sleepy') return `<ellipse cx="100" cy="${y + 2}" rx="4" ry="2" fill="${inner}">${animate('ry', '2;2;7;7;2;2', 4)}</ellipse>`
  if (mood === 'curious' || mood === 'typing') return `<ellipse cx="100" cy="${y + 1}" rx="3" ry="2.800" fill="${inner}"/>`
  if (mood === 'working') return line(`M93 ${y + 1}L107 ${y}`, lip, 2)
  // grown women: slim painted lips with one corner lifted
  if (f.her && f.grown) return shape(`M90 ${y}Q95 ${y - 3} 100 ${y - 1}Q105 ${y - 3.5} 111 ${y - 3}Q106 ${y + 4} 100 ${y + 4}Q94 ${y + 4} 90 ${y}Z`, '#cf1f4a') + line(`M90 ${y}q11 2.500 21-3l2.500-2`, '#8a0a2a', 0.9)
  if (!f.young) return line(`M90 ${y + 1}Q100 ${y - 1} 110 ${y}`, lip, 2.2) + line(`M94 ${y + 7}q6 2 12 0`, '#c9868c', 1.4)
  return line(`M91 ${y}Q101 ${y + 6} 111 ${y - 2}`, lip, 2)
}

// ---- hair --------------------------------------------------------------

// One tapered lock: rooted at (x0, y0), bowed through (x1, y1), ending in a point.
type Lock = [x0: number, y0: number, x1: number, y1: number, x2: number, y2: number, w: number]

// Each lock gets its own outline, a shaded side and a fine strand of light.
const locks = (list: Lock[], shade: string) =>
  list
    .map(([x0, y0, x1, y1, x2, y2, w], i) => {
      const body = `M${x0 - w} ${y0}Q${x1 - w * 0.8} ${y1} ${x2} ${y2}Q${x1 + w * 0.8} ${y1} ${x0 + w} ${y0}Z`
      const side = `M${x0 + w * 0.2} ${y0}Q${x1 + w * 0.15} ${y1} ${x2} ${y2}Q${x1 + w * 0.8} ${y1} ${x0 + w} ${y0}Z`
      const gleam = i % 2 ? '' : line(`M${x0 - w * 0.4} ${y0 + 4}Q${x1 - w * 0.45} ${y1} ${x2 + (x1 - x2) * 0.3} ${y2 + (y1 - y2) * 0.3}`, '#ffffff66', 1.1)
      return shape(body, 'url(#hair)', EDGE, 0.9) + `<path d="${side}" fill="${shade}" opacity="0.4"/>` + gleam
    })
    .join('')

const FRINGE_HER: Lock[] = [
  [66, 40, 52, 70, 56, 112, 9], [134, 40, 148, 70, 146, 112, 9], [78, 32, 66, 62, 70, 96, 10], [122, 32, 134, 62, 130, 94, 10],
  [90, 28, 82, 56, 82, 90, 9], [112, 28, 122, 56, 119, 86, 9], [100, 26, 108, 54, 100, 80, 7], [102, 28, 92, 52, 94, 74, 5],
]
const FRINGE_LAYERED: Lock[] = [
  [66, 44, 46, 72, 50, 116, 9], [134, 44, 154, 72, 150, 114, 9], [74, 36, 56, 66, 62, 102, 10], [126, 36, 144, 64, 138, 100, 10],
  [86, 30, 70, 58, 72, 94, 11], [114, 30, 132, 58, 128, 88, 10], [98, 26, 84, 54, 86, 100, 10], [104, 28, 116, 56, 110, 92, 9], [96, 30, 100, 54, 100, 84, 6],
]
const TUFTS: Lock[] = [[70, 36, 48, 34, 34, 52, 9], [130, 36, 152, 34, 168, 50, 9], [88, 24, 72, 8, 52, 14, 10], [112, 24, 130, 6, 150, 12, 10], [100, 22, 106, 4, 122, -2, 9]]
const MESSY: Lock[] = [[62, 62, 34, 82, 36, 122, 9], [138, 62, 166, 82, 164, 120, 9], [64, 80, 48, 108, 34, 138, 8], [136, 80, 152, 108, 168, 136, 8], [68, 96, 62, 120, 50, 146, 7], [132, 96, 138, 120, 152, 144, 7]]

// [behind the face, over it]
const hairdo = (style: string, ring: string, shade: string): [string, string] => {
  const cap = shape('M100 14C62 14 46 40 48 82C54 62 64 44 100 36C136 44 146 62 152 82C154 40 138 14 100 14Z', 'url(#hair)', EDGE, 1)
  const fringe = cap + locks(FRINGE_HER, shade)
  const shine = line('M66 42Q82 26 104 26M112 28q16 4 24 18', '#ffffff7a', 3.6)
  const sides = locks([[58, 72, 34, 130, 44, 196, 10], [142, 72, 166, 130, 156, 196, 10], [60, 90, 56, 140, 66, 184, 6], [140, 90, 144, 140, 134, 184, 6]], shade)
  const curtain = shape('M100 12C52 12 36 50 38 96C38 130 26 160 10 204L190 204C174 160 162 130 162 96C164 50 148 12 100 12Z', 'url(#hair)', EDGE) + line('M48 100q-4 46-24 90M152 100q4 46 24 90M60 130q0 40-18 70M140 130q0 40 18 70M36 150q-6 24-18 46M164 150q6 24 18 46', '#00000055', 1.3)
  if (style === 'side') return [curtain + shape('M52 44C22 44 8 76 20 112C28 134 24 156 12 172C46 166 56 140 48 114C42 92 44 68 62 56Z', 'url(#hair)', EDGE), fringe + sides + shine + `<circle cx="52" cy="50" r="6" fill="${ring}" stroke="${EDGE}"/>`]
  if (style === 'flow') return [curtain, fringe + sides + shine]
  if (style === 'twin') return [both(shape('M58 38C26 34 8 70 16 112C20 138 14 160 4 180C34 172 46 146 44 118C42 92 46 70 62 56Z', 'url(#hair)', EDGE) + line('M36 56q-18 30-12 66t-10 52M46 58q-14 30-6 60t-16 56', '#00000055', 1.3)), fringe + sides + shine + both(`<circle cx="52" cy="46" r="7" fill="${ring}" stroke="${EDGE}"/>`)]
  if (style === 'high') return [shape('M104 14C150-14 196 24 180 80C174 110 186 140 196 160C166 150 152 120 154 88C156 60 140 34 108 30Z', 'url(#hair)', EDGE) + line('M118 14q46-2 52 44t18 92M122 26q34 4 36 40t20 76', '#00000055', 1.3), fringe + shine + `<path d="M108 14l18-6-2 14 16 2-20 8Z" fill="${ring}" stroke="${EDGE}"/>`]
  if (style === 'tied') return [shape('M100 14C56 14 44 48 46 92C46 140 38 170 30 204L66 204L70 130L130 130L134 204L170 204C162 170 154 140 154 92C156 48 144 14 100 14Z', 'url(#hair)', EDGE), cap + locks(FRINGE_LAYERED, shade) + shine + `<ellipse cx="100" cy="8" rx="17" ry="13" fill="url(#hair)" stroke="${EDGE}"/><path d="M78 16h44" stroke="${ring}" stroke-width="5" stroke-linecap="round"/>`]
  if (style === 'spiky') return [locks(MESSY, shade), cap + locks(TUFTS, shade) + locks(FRINGE_LAYERED, shade) + shine]
  return [locks(MESSY.slice(0, 2), shade), cap + locks(FRINGE_LAYERED, shade) + shine]
}

// ---- the whole drawing -------------------------------------------------

const chest = (her: boolean) => (her ? 'M46 250L50 196Q56 168 80 163L88 156L112 156L120 163Q144 168 150 196L154 250Z' : 'M14 250L20 192Q28 164 70 158L86 152L114 152L130 158Q172 164 180 192L186 250Z')

// Holiday clothes, cut for these shoulders.
const holidayClothes = (fx: string, her: boolean) => {
  const body = (fill: string) => shape(chest(her), fill, EDGE, 1.6)
  if (fx === 'tet') return `${body('#cf1020')}${shape('M84 150h32l2 16q-18 9-36 0Z', '#cf1020', '#f6cf5a', 2.4)}${line('M100 169q14 16 40 14l-2 60', '#f6cf5a', 2.6)}${[[100, 169], [114, 181], [138, 185], [139, 200]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fde68a" stroke="#92400e"/>`).join('')}`
  if (fx === 'noel') return `${body('#d11a2e')}${shape('M70 160Q100 188 130 160L140 172Q100 208 60 172Z', '#fff', '#cbd5e1')}<circle cx="100" cy="190" r="5" fill="#15803d"/>`
  if (fx === 'newyear') return her ? `${body('#7428c4')}${line('M82 164q18 18 36 0', '#fff', 4)}` : `${body('#1f2a44')}${shape('M78 158L100 198 122 158Z', '#f8fafc')}${shape('M100 164l-16-9v18ZM100 164l16-9v18Z', '#7c3aed')}`
  return ''
}

// Every colour becomes black or white by how light it is.
const toInk = (svg: string) =>
  svg.replace(/#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-zA-Z])/g, (_, hex: string) => {
    const full = hex.length === 3 ? [...hex].map(c => c + c).join('') : hex
    const [r, g, b] = [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16))
    return (0.3 * r! + 0.59 * g! + 0.11 * b! > 165 ? '#ffffff' : '#111111') + full.slice(6)
  })

const portrait = (spec: Spec, sex: Sex, age: Age, mood: Mood, fx: string, isInk = false) => {
  const her = sex === 'female'
  const f: Face = { her, young: age === 'child' || age === 'teen', grown: age === 'adult' || age === 'middle' }
  const look = spec.palette[sex]
  const hair = isInk && age !== 'elder' ? ['#111111', '#111111', '#000000'] : age === 'elder' ? ['#ffffff', '#d7dbe6', '#9ca3b8'] : age === 'middle' ? ['#9a96a8', look.hair[1], look.hair[2]] : look.hair
  const style = age === 'child' && her ? 'twin' : age === 'elder' && !her ? 'swept' : spec.style[sex]
  const [behind, front] = hairdo(style, look.shine, hair[2]!)
  const jaw = f.young
    ? 'M100 34C64 34 58 62 60 92C62 120 74 134 88 143Q100 150 112 143C126 134 138 120 140 92C142 62 136 34 100 34Z'
    : her
      ? 'M100 30C68 30 60 58 61 90C62 110 68 122 76 130L93 146Q100 151 107 146L124 130C132 122 138 110 139 90C140 58 132 30 100 30Z'
      : 'M100 30C66 30 59 58 60 90C61 112 65 124 72 133L90 149Q100 154 110 149L128 133C135 124 139 112 140 90C141 58 134 30 100 30Z'
  const neck = her ? 'M87 126v34q13 14 26 0v-34Z' : 'M82 126v32q18 16 36 0v-32Z'
  const clothes = holidayClothes(fx, her) || spec.clothes(sex)
  const blush = mood === 'praised' || mood === 'happy' || age === 'child' ? both(`<ellipse cx="68" cy="118" rx="11" ry="5" fill="#ff6b8a" opacity="0.45"/>`) : ''
  const lines = age === 'elder' ? both(line('M58 113q6 5 12 4M76 138q-4 4-5 10', '#b4777c', 1.2)) + line('M82 58q18-4 36 0', '#b4777c', 1.2) : age === 'middle' ? both(line('M62 116q5 4 10 3', '#b4777c', 1)) : ''
  const beard = !her && age === 'elder' ? shape('M72 126Q76 190 100 204Q124 190 128 126Q116 146 100 140Q84 146 72 126Z', '#f1f3f8', '#9ca3b8') : !her && age === 'middle' ? shape('M84 127q8-7 16-1q8-6 16 1q-8 3-16 0q-8 3-16 0Z', '#4b4453') : ''
  const glasses = her && age === 'elder' ? `<g fill="none" stroke="#8a6d3b" stroke-width="1.8">${both('<circle cx="77" cy="101" r="21"/>')}<path d="M98 99h4"/></g>` : ''
  const drawing = `<defs>${grad('hair', hair)}${grad('iris', look.iris)}${grad('skin', ['#fff0ea', SKIN, '#f7cfc6'])}${grad('gold', ['#fff3b8', '#e2a93c', '#8a5412'], 1)}</defs>
${spec.back?.(sex) ?? ''}${behind}
${shape(neck, 'url(#skin)', EDGE, 1.1)}${shape(`M${her ? 87 : 82} 140Q100 162 ${her ? 113 : 118} 140v10Q100 170 ${her ? 87 : 82} 150Z`, SHADE)}
${clothes}
${both(shape('M62 92L48 84Q48 104 63 112Z', SKIN, EDGE, 1.1))}
${shape(jaw, 'url(#skin)', EDGE)}${shape('M62 74Q68 88 74 84L86 94L94 78L104 96L112 80L122 92L130 80L138 88L138 50L62 50Z', SHADE)}
${blush}${lines}${eyes(mood, f)}
<path d="M100 100L95 121l8 2Z" fill="${SHADE}" opacity="0.45"/>${line('M101 110l-4 11 5 1.500', '#a9646e', 1.3)}<path d="M140 88C141 112 128 132 110 148C124 128 132 108 132 84Z" fill="${SHADE}" opacity="0.55"/>${line('M55 93q4 2 5 10M145 93q-4 2-5 10', '#b9737c', 1.1)}${mouth(mood, f)}${beard}${glasses}
${front}${brows(mood, hair[2]!, f)}${fx === 'tet' || fx === 'noel' || fx === 'newyear' ? '' : (spec.extra?.(sex, f.grown) ?? '')}`
  return `<g transform="scale(0.5)">${isInk ? '<circle cx="100" cy="100" r="112" fill="#ffffff"/>' + toInk(drawing) : drawing}</g>`
}

// ---- the cast ----------------------------------------------------------

const earring = (color: string) => both(`<circle cx="55" cy="112" r="2.600" fill="url(#gold)"/>${shape('M55 116l-5 11 5 6 5-6Z', color, EDGE, 0.8)}`)
const sword = (x: number, angle: number, wrap: string) => `<g transform="rotate(${angle} ${x} 120)"><rect x="${x - 5}" y="60" width="10" height="190" fill="#cfd8e8" stroke="${EDGE}"/><rect x="${x - 14}" y="52" width="28" height="9" rx="4" fill="url(#gold)" stroke="${EDGE}"/><rect x="${x - 5}" y="18" width="10" height="34" rx="4" fill="${wrap}" stroke="${EDGE}"/></g>`
const crossRobe = (sex: Sex, cloth: string, trim: string) => `${shape(chest(sex === 'female'), cloth, EDGE, 1.6)}${line('M84 156L128 220', trim, 9)}${line('M116 156L84 200', trim, 9)}${line(sex === 'female' ? 'M50 214h100' : 'M18 214h164', trim, 4)}`

const SPECS: Record<string, Spec> = {
  // anime
  student: {
    theme: 'anime',
    lean: 'female',
    palette: { female: { hair: ['#7fe3e0', '#1f9fb5', '#0d4f6b'], iris: ['#0b3b52', '#1fa7c9', '#d5fbff'], shine: '#ff8fb1' }, male: { hair: ['#6fa8ff', '#2b5cc4', '#132a66'], iris: ['#10204a', '#3b72d9', '#cfe0ff'], shine: '#ffd166' } },
    style: { female: 'flow', male: 'spiky' },
    clothes: sex =>
      sex === 'female'
        ? `${shape(chest(true), '#f6f8ff', EDGE, 1.6)}${shape('M70 164L100 206 130 164 116 156 100 184 84 156Z', '#243b7a', EDGE)}${shape('M100 198l-18-9v20ZM100 198l18-9v20Z', '#e11d48', EDGE, 0.8)}<circle cx="100" cy="199" r="5" fill="#fb7185"/>`
        : `${shape(chest(false), '#243154', EDGE, 1.6)}${shape('M80 156L100 200 120 156Z', '#f6f8ff', EDGE)}${shape('M96 162h8l5 30-9 10-9-10Z', '#c81e3a', EDGE, 0.8)}`,
    extra: sex => (sex === 'female' ? '<path d="M136 46l20-10v20ZM136 46l-4-20 16 4Z" fill="#ff8fb1" stroke="#22101f"/>' : ''),
  },
  maid: {
    theme: 'anime',
    lean: 'female',
    palette: { female: { hair: ['#ffc2dd', '#e862a3', '#8a1f66'], iris: ['#3b1053', '#9b4fd1', '#f0d5ff'], shine: '#ffffff' }, male: { hair: ['#8b8fa8', '#3c3f58', '#15162a'], iris: ['#3a1c06', '#c07a22', '#ffe7b0'], shine: '#e2a93c' } },
    style: { female: 'twin', male: 'swept' },
    clothes: sex =>
      sex === 'female'
        ? `${shape(chest(true), '#241f33', EDGE, 1.6)}${shape('M74 196h52l10 54H64Z', '#fff', '#aab4d4')}${shape('M78 158Q100 180 122 158l6 12Q100 200 72 170Z', '#fff', '#aab4d4')}${shape('M100 182l-17-9v19ZM100 182l17-9v19Z', '#e11d48', EDGE, 0.8)}`
        : `${shape(chest(false), '#17151f', EDGE, 1.6)}${shape('M80 154L100 216 120 154Z', '#fff', EDGE)}${line('M80 156l-16 26 34 68M120 156l16 26-34 68', '#4b4862', 3)}${shape('M100 164l-16-9v18ZM100 164l16-9v18Z', '#111018', '#6b6885', 0.8)}`,
    extra: (sex, grown) =>
      sex === 'female'
        ? `${line('M52 46Q100 0 148 46', '#fff', 11)}${[[58, 36], [76, 22], [100, 16], [124, 22], [142, 36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#fff" stroke="#aab4d4"/>`).join('')}${line('M54 50Q100 10 146 50', '#241f33', 3)}${grown ? earring('#e11d48') : ''}`
        : grown
          ? `<circle cx="123" cy="101" r="22" fill="#ffffff18" stroke="url(#gold)" stroke-width="2.500"/>${line('M143 110q10 30-6 56', '#e2a93c', 1.2)}`
          : '',
  },
  samurai: {
    theme: 'anime',
    lean: 'male',
    palette: { female: { hair: ['#ff8a5c', '#cf2f2f', '#5c0f1c'], iris: ['#451a03', '#ea8a12', '#ffedb0'], shine: '#f8fafc' }, male: { hair: ['#ff7a59', '#b91c1c', '#450a0a'], iris: ['#451a03', '#d97706', '#fde68a'], shine: '#f8fafc' } },
    style: { female: 'high', male: 'spiky' },
    back: () => sword(166, 26, '#7c2d12'),
    clothes: sex => crossRobe(sex, '#1e3a8a', '#e8eefc'),
    extra: () => `${line('M55 66Q100 50 145 66', '#111827', 9)}<rect x="88" y="52" width="24" height="12" rx="2" fill="#cbd5e1" stroke="#22101f"/>`,
  },
  shiro: {
    theme: 'anime',
    lean: 'male',
    palette: { male: { hair: ['#ffffff', '#dfe1ee', '#9a9fbd'], iris: ['#2a0f4a', '#8b4fc4', '#e9d2ff'], shine: '#c4b5fd' }, female: { hair: ['#ffffff', '#e4e0f2', '#a49bc4'], iris: ['#2a0f4a', '#a04fc4', '#f4d2ff'], shine: '#c4b5fd' } },
    style: { male: 'swept', female: 'flow' },
    clothes: sex => `${shape(chest(sex === 'female'), '#3a3f55', EDGE, 1.6)}${both(shape('M86 152L100 178L82 188L68 162Z', '#f4f5fb', EDGE, 1.2))}`,
  },
  kaze: {
    theme: 'anime',
    lean: 'male',
    palette: { male: { hair: ['#fbf0c4', '#dcc27a', '#8f7438'], iris: ['#3d1606', '#b4501a', '#ffcf9a'], shine: '#fde68a' }, female: { hair: ['#fff3c9', '#ecc766', '#9c7526'], iris: ['#3d1606', '#c2621a', '#ffdcae'], shine: '#fb7185' } },
    style: { male: 'spiky', female: 'high' },
    clothes: sex => `${shape(chest(sex === 'female'), '#2f3548', EDGE, 1.6)}${both(shape('M86 152L98 182L78 192L66 160Z', '#f8fafc', EDGE, 1.2))}`,
  },
  rin: {
    theme: 'anime',
    lean: 'female',
    palette: { female: { hair: ['#4a4a5c', '#1d1c27', '#0a0a10'], iris: ['#0d0d16', '#3d3b55', '#c9c6e8'], shine: '#e11d48' }, male: { hair: ['#4a4a5c', '#1d1c27', '#0a0a10'], iris: ['#0d0d16', '#3d3b55', '#c9c6e8'], shine: '#e11d48' } },
    style: { female: 'side', male: 'swept' },
    clothes: sex => `${shape(chest(sex === 'female'), '#f4f6fc', EDGE, 1.6)}${both(shape('M86 152L100 176L80 186L70 160Z', '#ffffff', EDGE, 1.4))}${shape('M93 174h14l-3 9 9 40-13 14-13-14 9-40Z', '#1b1a26', EDGE, 1)}${both(line('M64 180q-8 20-6 44', '#8d96bd', 1.6))}`,
  },
  // donghua
  immortal: {
    theme: 'donghua',
    lean: 'female',
    palette: { female: { hair: ['#ffffff', '#cfdcf2', '#7d8fbc'], iris: ['#06363a', '#0fa3a0', '#d3fffa'], shine: '#5eead4' }, male: { hair: ['#f4f7ff', '#b9c6e4', '#5f6f9e'], iris: ['#0c2a4a', '#2f7fc4', '#d5ecff'], shine: '#7dd3fc' } },
    style: { female: 'flow', male: 'tied' },
    back: () => `<circle cx="100" cy="92" r="92" fill="#7ff5ea" opacity="0.16">${animate('r', '84;96;84', 3.4)}</circle>`,
    clothes: sex => crossRobe(sex, '#eef9fb', '#57c7c2'),
    extra: (sex, grown) =>
      `${sex === 'female' ? `${shape('M100 44C92 32 94 18 100 8C106 18 108 32 100 44Z', '#a7f3e4', '#0f766e')}${both(shape('M96 42C82 40 72 28 72 16C84 20 92 28 96 42Z', '#d5fff6', '#0f766e') + shape('M92 46C78 50 64 44 58 34C72 34 84 38 92 46Z', '#a7f3e4', '#0f766e'))}<circle cx="100" cy="42" r="5" fill="#14b8a6" stroke="#22101f"/>` : shape('M84 14h32l-6-16H90Z', '#a7f3e4', '#0f766e')}${line('M100 60q4 6 0 12q-4-6 0-12', '#0d9488', 2.4)}${sex === 'female' && grown ? earring('#14b8a6') : ''}`,
  },
  wuxia: {
    theme: 'donghua',
    lean: 'male',
    palette: { female: { hair: ['#5b5470', '#221c30', '#0b0912'], iris: ['#2a0a0a', '#9f2a2a', '#ffc9a8'], shine: '#e11d48' }, male: { hair: ['#4d4a63', '#1c1928', '#08070d'], iris: ['#24120a', '#7a4a21', '#f0d3a8'], shine: '#dc2626' } },
    style: { female: 'high', male: 'high' },
    back: () => sword(34, -26, '#991b1b'),
    clothes: sex => `${crossRobe(sex, '#252a38', '#b91c1c')}${shape('M26 196Q40 170 68 164L60 190Z', '#4b5568', EDGE)}`,
    extra: (sex, grown) => (sex === 'female' && grown ? earring('#dc2626') : ''),
  },
  sovereign: {
    theme: 'donghua',
    lean: 'female',
    palette: { female: { hair: ['#8f6ad8', '#43207a', '#160833'], iris: ['#2b0650', '#a43be0', '#f6d0ff'], shine: '#c084fc' }, male: { hair: ['#6b5aa8', '#2a1a55', '#0c0620'], iris: ['#3b0414', '#d01f45', '#ffc0c8'], shine: '#f43f5e' } },
    style: { female: 'flow', male: 'tied' },
    clothes: sex => `${crossRobe(sex, '#6d0f24', '#e2a93c')}${both(shape('M24 204Q26 176 62 168Q54 182 58 194L40 206Z', 'url(#gold)', EDGE))}`,
    extra: (sex, grown) =>
      `${both(shape('M70 40C48 38 36 22 38 2C50 18 62 22 80 26Z', '#e8ecf6', '#4b4a6a') + shape('M62 52C48 56 34 50 28 38C42 40 52 40 66 42Z', '#cfd4e6', '#4b4a6a'))}${shape('M66 48Q84 24 100 0Q116 24 134 48Q116 38 100 54Q84 38 66 48Z', '#eef1fa', '#4b4a6a')}<path d="M100 12l8 16-8 14-8-14Z" fill="#a855f7" stroke="#22101f"/><circle cx="98" cy="24" r="2.400" fill="#fff"/>${line('M100 62v10', '#c4122d', 3)}${sex === 'female' && grown ? earring('#a855f7') : ''}`,
  },
}

export type Drawn = Person & { dressed: (sex: Sex, age: Age, mood: Mood, fx: string, isInk: boolean) => string }

const HUMANS: Record<string, Drawn> = Object.fromEntries(
  Object.entries(SPECS).map(([name, spec]) => [name, { theme: spec.theme, lean: spec.lean, head: (s: Sex, a: Age, m: Mood) => portrait(spec, s, a, m, ''), body: () => '', dressed: (s: Sex, a: Age, m: Mood, fx: string, isInk: boolean) => portrait(spec, s, a, m, fx, isInk) }]),
)

export const DRAWN: Record<string, Person> = { ...HUMANS, ...ARENA }
