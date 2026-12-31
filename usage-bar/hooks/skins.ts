// Mecha mascots. Each is drawn in a 100 x 96 box; `mood` picks the eyes, `color` is the mood's color.
import type { Mood } from '../types'

export type Skin = (mood: Mood, color: string) => string

const loop = 'repeatCount="indefinite"'
export const anim = (attr: string, values: string, dur: number, begin = 0) =>
  `<animate attributeName="${attr}" values="${values}" dur="${dur}s" begin="${begin}s" ${loop}/>`
export const move = (type: 'translate' | 'rotate' | 'scale', values: string, dur: number) =>
  `<animateTransform attributeName="transform" type="${type}" values="${values}" dur="${dur}s" ${loop}/>`

// LED eyes centred on x = 50 -/+ gap.
export const eyes = (mood: Mood, color: string, y: number, gap: number, kind: 'bar' | 'slit' | 'big') => {
  const l = 50 - gap
  const r = 50 + gap
  const open = (x: number, side: 1 | -1) => {
    if (kind === 'bar') return `<rect x="${x - 6}" y="${y - 3}" width="12" height="6" rx="1.5" fill="${color}"/>`
    if (kind === 'slit') return `<path d="M${x - 7 * side} ${y - 4}L${x + 7 * side} ${y}L${x + 5 * side} ${y + 3}L${x - 6 * side} ${y + 1}Z" fill="${color}"/>`
    return `<rect x="${x - 5.5}" y="${y - 7}" width="11" height="14" rx="5.5" fill="${color}"/><circle cx="${x - 2}" cy="${y - 3}" r="2.2" fill="#fff"/><circle cx="${x + 2}" cy="${y + 3}" r="1.1" fill="#fff"/>`
  }
  const both = open(l, 1) + open(r, -1)
  const stroke = (d: string) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
  const heart = (x: number) => `<path d="M${x} ${y + 6}c-11-7-6-15 0-9 6-6 11 2 0 9Z" fill="#fb7185"/>`
  if (mood === 'idle') return `<g>${both}${anim('opacity', '1;1;1;1;1;1;1;1;1;1;1;1;1;1;0.1;1', 3.5)}</g>`
  if (mood === 'typing') return `<g>${both}${move('translate', '-2.5 0;2.5 0;-2.5 0', 1.6)}</g>`
  if (mood === 'working') return `<g>${both}${anim('opacity', '1;0.25;1', 0.45)}</g>`
  if (mood === 'happy') return stroke(`M${l - 6} ${y + 2}q6-9 12 0M${r - 6} ${y + 2}q6-9 12 0`)
  if (mood === 'curious') return `${open(l, 1)}${stroke(`M${r - 6} ${y}h12`)}`
  if (mood === 'praised') return `<g>${heart(l)}${heart(r)}${anim('opacity', '1;0.55;1', 0.6)}</g>`
  if (mood === 'sad')
    return `${stroke(`M${l - 6} ${y - 1}q7 1 11-4M${r + 6} ${y - 1}q-7 1-11-4`)}<circle cx="${l}" cy="${y + 4}" r="3" fill="${color}"/><circle cx="${r}" cy="${y + 4}" r="3" fill="${color}"/><path d="M${l - 4} ${y + 7}q-3 5 0 6t0-6Z" fill="#7dd3fc">${anim('opacity', '0;1;0', 1.4)}</path>`
  if (mood === 'sleepy') return stroke(`M${l - 6} ${y}q6 5 12 0M${r - 6} ${y}q6 5 12 0`)
  return stroke(`M${l - 4} ${y - 4}l8 8M${l + 4} ${y - 4}l-8 8M${r - 4} ${y - 4}l8 8M${r + 4} ${y - 4}l-8 8`)
}

export const mouth = (mood: Mood, y: number, color: string) => {
  const line = (d: string) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/>`
  if (mood === 'happy' || mood === 'praised') return `<path d="M43 ${y - 2}q7 11 14 0Z" fill="${color}"/>`
  if (mood === 'curious' || mood === 'working') return `<ellipse cx="50" cy="${y + 1}" rx="2.6" ry="3" fill="${color}"/>`
  if (mood === 'sad') return line(`M45 ${y + 3}q5-5 10 0`)
  if (mood === 'error') return line(`M44 ${y + 2}q3-4 6 0t6 0`)
  if (mood === 'sleepy')
    return `<ellipse cx="50" cy="${y + 1}" rx="3" ry="1" fill="${color}">${anim('ry', '1;1;6;6;1;1', 4)}${anim('rx', '3;3;5;5;3;3', 4)}</ellipse>`
  return line(`M45 ${y}q5 4 10 0`)
}

const bolts = (color: string, ...at: [number, number][]) => at.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.7" fill="${color}"/>`).join('')

// Friendly all-rounder.
const scout: Skin = (mood, color) => `
<path d="M76 26V6" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/><circle cx="76" cy="6" r="4" fill="#fb923c">${anim('opacity', '1;0.3;1', 1.4)}</circle>
<rect x="11" y="39" width="11" height="24" rx="5" fill="#0d9488"/><rect x="78" y="39" width="11" height="24" rx="5" fill="#0d9488"/>
<path d="M20 38Q22 14 50 13Q78 14 80 38V58Q78 74 62 77H38Q22 74 20 58Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
<path d="M27 25Q35 16 50 16Q65 16 73 25L66 30H34Z" fill="#0d9488"/>
<rect x="24" y="36" width="52" height="26" rx="12" fill="#0f172a" stroke="#64748b" stroke-width="2"/>
${eyes(mood, color, 49, 12, 'bar')}
<path d="M38 66h24l-4 9H42Z" fill="#475569"/><path d="M45 68v5M50 68v5M55 68v5" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>`

// Heavy industrial frame: square armor, hazard stripes, exhaust stacks.
const titan: Skin = (mood, color) => `
<rect x="6" y="24" width="10" height="40" fill="#4b5563"/><rect x="84" y="24" width="10" height="40" fill="#4b5563"/><rect x="7" y="18" width="8" height="7" fill="#111827"/><rect x="85" y="18" width="8" height="7" fill="#111827"/>
<path d="M18 22l8-10h48l8 10v44l-10 10H28L18 66Z" fill="#6b7280" stroke="#1f2937" stroke-width="2"/>
<path d="M28 12h44l-4 14H32Z" fill="#9ca3af"/><rect x="42" y="6" width="16" height="8" fill="#f59e0b"/>
<rect x="22" y="34" width="56" height="20" fill="#030712"/><path d="M22 34h56" stroke="#9ca3af" stroke-width="3"/>
${eyes(mood, color, 44, 14, 'bar')}
<path d="M30 58h40l-4 16H34Z" fill="#374151"/><path d="M36 62h28M37 66h26M39 70h22" stroke="#111827" stroke-width="2"/>
<g fill="#d1d5db"><circle cx="23" cy="27" r="1.6"/><circle cx="77" cy="27" r="1.6"/><circle cx="23" cy="62" r="1.6"/><circle cx="77" cy="62" r="1.6"/></g>`

// Sharp combat unit: faceted helmet, slit eyes, rear blades.
const sentinel: Skin = (mood, color) => `
<path d="M22 40L2 8l26 20ZM78 40L98 8 72 28Z" fill="#475569" stroke="#94a3b8" stroke-width="1"/>
<path d="M50 4l26 20 6 28-14 22-18 8-18-8-14-22 6-28Z" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/>
<path d="M50 4l8 26-8 10-8-10Z" fill="#64748b"/><path d="M50 10v18" stroke="${color}" stroke-width="2.5" stroke-linecap="round"/>
<path d="M22 38l28 8 28-8-4 18-24 6-24-6Z" fill="#020617"/>
${eyes(mood, color, 49, 12, 'slit')}
<path d="M34 62l16 6 16-6-6 14-10 5-10-5Z" fill="#475569"/><path d="M42 68l8 9 8-9" fill="none" stroke="#0f172a" stroke-width="2"/>`

// Pink unit: antenna bow, segmented side cables, LED screen face.
const mechaGirl: Skin = (mood, color) => `
<g fill="#f472b6" stroke="#9d174d" stroke-width="1.5"><rect x="3" y="44" width="13" height="10" rx="3"/><rect x="2" y="56" width="12" height="10" rx="3"/><rect x="3" y="68" width="10" height="9" rx="3"/><path d="M4 79h9l-4 12Z"/>
<rect x="84" y="44" width="13" height="10" rx="3"/><rect x="86" y="56" width="12" height="10" rx="3"/><rect x="87" y="68" width="10" height="9" rx="3"/><path d="M87 79h9l-5 12Z"/></g>
<path d="M17 34l13-18h40l13 18v30L68 77H32L17 64Z" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
<path d="M17 34l13-18h40l13 18-21-6-12 8-12-8Z" fill="#ec4899"/>
<path d="M30 16l8 13M70 16l-8 13M24 68l10-4M76 68l-10-4" stroke="#db2777" stroke-width="1.2"/>
<circle cx="16" cy="49" r="9" fill="#334155" stroke="#f9a8d4" stroke-width="3"/><circle cx="84" cy="49" r="9" fill="#334155" stroke="#f9a8d4" stroke-width="3"/>
<path d="M50 16V8" stroke="#94a3b8" stroke-width="2.5"/><path d="M50 9L34 1v16ZM50 9l16-8v16Z" fill="#fb7185" stroke="#9f1239" stroke-width="1.2"/><circle cx="50" cy="9" r="4.5" fill="#fde047"/>
<rect x="25" y="36" width="50" height="31" rx="11" fill="#1f1235" stroke="#f472b6" stroke-width="2.5"/>
${eyes(mood, color, 48, 12, 'big')}${mouth(mood, 60, color)}
<g fill="#fb7185" opacity="0.7"><rect x="28" y="57" width="7" height="3" rx="1.5"/><rect x="65" y="57" width="7" height="3" rx="1.5"/></g>
${bolts('#db2777', [23, 36], [77, 36], [34, 72], [66, 72])}`

// Blue unit: swept fin crest, headset, angular armor.
const mechaBoy: Skin = (mood, color) => `
<path d="M18 36l10-18h44l10 18v28L66 79H34L18 64Z" fill="#dbeafe" stroke="#1e40af" stroke-width="2"/>
<path d="M18 36l10-18h44l10 18-18-7H36Z" fill="#2563eb"/><path d="M42 29L58 1l20-1-14 16 6 13Z" fill="#38bdf8" stroke="#1e3a8a" stroke-width="1.5"/>
<rect x="9" y="40" width="13" height="24" rx="4" fill="#1e40af"/><rect x="78" y="40" width="13" height="24" rx="4" fill="#1e40af"/>
<path d="M13 46v12M87 46v12" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/><path d="M15 63q2 13 20 13" fill="none" stroke="#38bdf8" stroke-width="2.5"/><circle cx="36" cy="76" r="3" fill="#38bdf8"/>
<path d="M24 37h52v22L66 67H34L24 59Z" fill="#0b1730" stroke="#3b82f6" stroke-width="2.5"/>
${eyes(mood, color, 48, 12, 'big')}${mouth(mood, 60, color)}
${bolts('#1e40af', [28, 25], [72, 25], [24, 66], [76, 66])}`

// Round marshmallow bot.
const mochi: Skin = (mood, color) => `
<path d="M50 20V9" stroke="#94a3b8" stroke-width="3"/><path d="M50 10c-12-9-5-16 0-9 5-7 12 0 0 9Z" fill="#fb7185">${anim('opacity', '1;0.55;1', 1.2)}</path>
<circle cx="15" cy="54" r="10" fill="#94a3b8"/><circle cx="85" cy="54" r="10" fill="#94a3b8"/><circle cx="15" cy="54" r="4" fill="#f9a8d4"/><circle cx="85" cy="54" r="4" fill="#f9a8d4"/>
<rect x="17" y="20" width="66" height="66" rx="30" fill="#fff1f7" stroke="#f472b6" stroke-width="2.5"/>
<path d="M50 21v12M21 68q29 16 58 0" fill="none" stroke="#f9a8d4" stroke-width="1.5"/>
<rect x="24" y="35" width="52" height="34" rx="16" fill="#2a1030"/>
${eyes(mood, color, 49, 12, 'big')}${mouth(mood, 61, color)}
${bolts('#f472b6', [32, 27], [68, 27])}`

// Mecha animals share one armored head with an LED screen; ears, horns and muzzle make the animal.
type Pet = {
  plate: string
  trim: string
  /** drawn behind the head: ears, horns, mane */
  back: string
  /** muzzle plate color; 'none' for animals that bring their own (beak, pig snout) */
  muzzle?: string
  /** drawn over everything */
  front?: string
}

const pet = ({ plate, trim, back, muzzle = '#f1f5f9', front = '' }: Pet): Skin => (mood, color) => `
${back}
<path d="M18 38l14-18h36l14 18v26L66 79H34L18 64Z" fill="${plate}" stroke="${trim}" stroke-width="2"/>
<path d="M50 20v12M19 63l12 4M81 63l-12 4" stroke="${trim}" stroke-width="1.5"/>
<rect x="24" y="33" width="52" height="28" rx="11" fill="#0f172a" stroke="${trim}" stroke-width="2.5"/>
${eyes(mood, color, 46, 12, 'big')}
${muzzle === 'none' ? '' : `<path d="M35 64h30l-5 14H40Z" fill="${muzzle}" stroke="${trim}" stroke-width="1.5"/><path d="M45 63h10l-5 5Z" fill="#1f2937"/>${mouth(mood, 72, '#1f2937')}`}
${front}
${bolts(trim, [26, 33], [74, 33], [22, 58], [78, 58])}`

const both = (left: string) => `${left}<g transform="translate(100 0) scale(-1 1)">${left}</g>`
const pointed = (outer: string, inner: string, tip = 4) =>
  both(`<path d="M20 42L18 ${tip}l28 20Z" fill="${outer}"/><path d="M24 32l-1-19 15 11Z" fill="${inner}"/>`)
const round = (outer: string, inner: string, r = 14) =>
  both(`<circle cx="24" cy="24" r="${r}" fill="${outer}"/><circle cx="24" cy="24" r="${r / 2}" fill="${inner}"/>`)
const whiskers = (color: string) => both(`<path d="M34 68L10 64M34 72L12 76" stroke="${color}" stroke-width="1.6" stroke-linecap="round"/>`)

const PETS: Record<string, Skin> = {
  dog: pet({ plate: '#d9a066', trim: '#7c4a21', back: '', front: both('<path d="M26 22Q6 18 5 46q0 16 12 14l5-24Z" fill="#8b5a2b" stroke="#5b3716" stroke-width="1.5"/>') + '<path d="M46 77q4 11 8 0Z" fill="#fb7185"/>' }),
  cat: pet({ plate: '#cbd5e1', trim: '#475569', back: pointed('#64748b', '#f9a8d4'), front: whiskers('#e2e8f0') }),
  hamster: pet({ plate: '#fcd9a0', trim: '#b45309', back: round('#f59e0b', '#fbcfe8', 11), front: both('<circle cx="25" cy="67" r="9" fill="#fff7ed" stroke="#b45309" stroke-width="1.2"/>') }),
  rabbit: pet({ plate: '#f1f5f9', trim: '#be7ca0', back: both('<g transform="rotate(-8 34 30)"><rect x="26" y="-4" width="15" height="42" rx="7.5" fill="#e2e8f0" stroke="#be7ca0" stroke-width="1.5"/><rect x="30.5" y="2" width="6" height="28" rx="3" fill="#f9a8d4"/></g>'), front: '<path d="M47 78h6v6h-6Z" fill="#fff" stroke="#94a3b8"/>' }),
  bear: pet({ plate: '#a16207', trim: '#5b3a0a', back: round('#854d0e', '#d6a15c'), muzzle: '#f5deb3' }),
  wolf: pet({ plate: '#64748b', trim: '#1e293b', back: pointed('#334155', '#cbd5e1', 0), front: both('<path d="M19 52L4 64l14-1-9 13 22-9Z" fill="#94a3b8"/>') }),
  fox: pet({ plate: '#f97316', trim: '#7c2d12', back: pointed('#ea580c', '#1f2937', 1), muzzle: '#ffffff', front: both('<path d="M18 52L5 66l27 6Z" fill="#fff7ed"/>') }),
  rat: pet({ plate: '#94a3b8', trim: '#334155', back: both('<circle cx="17" cy="24" r="17" fill="#64748b"/><circle cx="17" cy="24" r="10" fill="#f9a8d4"/>') + '<path d="M70 90q30 6 24-26" fill="none" stroke="#f9a8d4" stroke-width="3" stroke-linecap="round"/>', front: whiskers('#cbd5e1') }),
  buffalo: pet({ plate: '#475569', trim: '#0f172a', back: both('<path d="M30 30Q0 34 3 4q8 18 32 14Z" fill="#e7e5e4" stroke="#78716c" stroke-width="1.5"/>'), muzzle: '#cbd5e1', front: '<circle cx="50" cy="80" r="6" fill="none" stroke="#facc15" stroke-width="2.5"/>' }),
  tiger: pet({ plate: '#fb923c', trim: '#431407', back: round('#f97316', '#fde68a', 12), muzzle: '#fff7ed', front: '<path d="M42 21l8 9 8-9-3 0-5 5-5-5Z" fill="#1c1917"/>' + both('<path d="M19 44l9 3-9 3ZM20 54l9 2-8 4Z" fill="#1c1917"/>') + whiskers('#fff7ed') }),
  dragon: pet({ plate: '#10b981', trim: '#065f46', back: both('<path d="M34 24L24 0l-3 12-12-6 14 24Z" fill="#fde047" stroke="#a16207" stroke-width="1.5"/><path d="M19 42L1 36l9 12-10 8 18 4Z" fill="#34d399"/>'), muzzle: '#a7f3d0', front: '<path d="M45 18l5-10 5 10Z" fill="#fde047"/>' + both('<path d="M36 70Q20 70 14 84" fill="none" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>') }),
  snake: pet({ plate: '#84cc16', trim: '#365314', back: both('<path d="M30 22Q0 30 6 62q6 18 28 22Z" fill="#65a30d" stroke="#365314" stroke-width="1.5"/><path d="M16 44h10M13 54h12M18 66h10" stroke="#d9f99d" stroke-width="2"/>'), muzzle: '#ecfccb', front: '<path d="M50 78v8l-4 6M50 86l4 6" fill="none" stroke="#f43f5e" stroke-width="2" stroke-linecap="round"/>' }),
  horse: pet({ plate: '#b45309', trim: '#451a03', back: pointed('#92400e', '#fcd34d', 2) + '<path d="M62 18q28 8 24 34l8 2q-2 14-14 22l2-18Z" fill="#1c1917"/>', muzzle: '#fde68a', front: '<path d="M40 20q10-8 22 2-6 0-8 10-4-10-14-12Z" fill="#1c1917"/>' }),
  goat: pet({ plate: '#e7e5e4', trim: '#57534e', back: both('<path d="M34 24Q22-4 6 10q-10 14 4 26-2-18 8-20 8-2 10 14Z" fill="#a8a29e" stroke="#57534e" stroke-width="1.5"/>'), front: '<path d="M43 79h14l-7 17Z" fill="#a8a29e"/>' }),
  monkey: pet({ plate: '#92400e', trim: '#451a03', back: both('<circle cx="14" cy="50" r="13" fill="#92400e" stroke="#451a03" stroke-width="1.5"/><circle cx="14" cy="50" r="7" fill="#fcd9a0"/>'), muzzle: '#fcd9a0', front: '<path d="M43 20q4-14 10-6-2 2 0 8Z" fill="#451a03"/>' }),
  rooster: pet({ plate: '#f8fafc', trim: '#b91c1c', back: '<path d="M34 24q-4-16 8-12 0-14 12-8 12-6 12 8 8 0 2 14Z" fill="#ef4444"/>', muzzle: 'none', front: '<path d="M38 64h24L50 80Z" fill="#facc15" stroke="#a16207" stroke-width="1.5"/><path d="M39 68h22" stroke="#a16207" stroke-width="1.5"/><path d="M46 79q-4 12 4 12t4-12Z" fill="#ef4444"/>' }),
  pig: pet({ plate: '#f9a8d4', trim: '#9d174d', back: both('<path d="M22 38L12 8l32 16Z" fill="#f472b6" stroke="#9d174d" stroke-width="1.5"/>'), muzzle: 'none', front: '<rect x="35" y="63" width="30" height="17" rx="8.5" fill="#fbcfe8" stroke="#9d174d" stroke-width="1.5"/><ellipse cx="43" cy="71" rx="3" ry="4" fill="#9d174d"/><ellipse cx="57" cy="71" rx="3" ry="4" fill="#9d174d"/>' }),
}

export const BASE_SKINS: Record<string, Skin> = { scout, titan, sentinel, 'mecha-girl': mechaGirl, 'mecha-boy': mechaBoy, mochi, ...PETS }

// Vietnamese zodiac names that pick the same mascots.
export const ALIASES: Record<string, string> = { ty: 'rat', suu: 'buffalo', dan: 'tiger', mao: 'cat', meo: 'cat', thin: 'dragon', ti: 'snake', ngo: 'horse', mui: 'goat', than: 'monkey', dau: 'rooster', tuat: 'dog', hoi: 'pig' }
