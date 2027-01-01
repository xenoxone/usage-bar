// Fonts, color themes and background effects the person picks by command.
import { anim, move } from './skins'
import type { Look } from '../types'

// Fonts already on the machine. `scale` keeps the wider ones inside their column.
export const FONTS: Record<string, { family: string; scale: number }> = {
  default: { family: "'Segoe UI Variable Text', 'Segoe UI', system-ui, sans-serif", scale: 1 },
  segoe: { family: "'Segoe UI', system-ui, sans-serif", scale: 1 },
  tech: { family: "Bahnschrift, 'Segoe UI', sans-serif", scale: 1 },
  arial: { family: 'Arial, Helvetica, sans-serif', scale: 0.97 },
  verdana: { family: 'Verdana, Geneva, sans-serif', scale: 0.88 },
  tahoma: { family: 'Tahoma, Geneva, sans-serif', scale: 0.97 },
  trebuchet: { family: "'Trebuchet MS', Tahoma, sans-serif", scale: 0.97 },
  century: { family: "'Century Gothic', 'Segoe UI', sans-serif", scale: 0.88 },
  mono: { family: 'Consolas, Menlo, monospace', scale: 0.95 },
  cascadia: { family: "'Cascadia Mono', Consolas, monospace", scale: 0.88 },
  courier: { family: "'Courier New', Courier, monospace", scale: 0.88 },
  round: { family: "'Comic Sans MS', 'Segoe UI', sans-serif", scale: 0.95 },
  hand: { family: "'Segoe Print', 'Comic Sans MS', cursive", scale: 0.85 },
  serif: { family: 'Georgia, Cambria, serif', scale: 0.95 },
}

type Theme = { bg: [string, string, string]; grid: string; dots: [string, string, string, string]; card: string }

export const THEMES: Record<string, Theme> = {
  midnight: { bg: ['#0b1026', '#1e1240', '#06283a'], grid: '#818cf8', dots: ['#7dd3fc', '#c084fc', '#f0abfc', '#5eead4'], card: '#020617' },
  ocean: { bg: ['#04223a', '#063b52', '#0a1f4d'], grid: '#38bdf8', dots: ['#7dd3fc', '#67e8f9', '#a5f3fc', '#93c5fd'], card: '#02101f' },
  sakura: { bg: ['#3b0a2a', '#5b1a45', '#2e1048'], grid: '#f9a8d4', dots: ['#fbcfe8', '#f9a8d4', '#f472b6', '#fde2f3'], card: '#1f0518' },
  forest: { bg: ['#052e1a', '#0b3b2e', '#132a13'], grid: '#4ade80', dots: ['#86efac', '#bef264', '#5eead4', '#fde68a'], card: '#021207' },
  sunset: { bg: ['#3b0d0c', '#5a1e3a', '#4a2406'], grid: '#fb923c', dots: ['#fdba74', '#fca5a5', '#fde047', '#f9a8d4'], card: '#1c0705' },
  purple: { bg: ['#1e0b3d', '#3b0f66', '#14123f'], grid: '#c084fc', dots: ['#d8b4fe', '#a5b4fc', '#f0abfc', '#e9d5ff'], card: '#0f0524' },
  graphite: { bg: ['#111317', '#1f2329', '#16181d'], grid: '#94a3b8', dots: ['#cbd5e1', '#94a3b8', '#e2e8f0', '#64748b'], card: '#05070a' },
}

export const EFFECTS = ['auto', 'stars', 'snow', 'rain', 'bubbles', 'petals', 'fireflies', 'matrix', 'aurora', 'storm', 'lightning', 'sunny', 'tet', 'noel', 'newyear', 'none'] as const

export const DEFAULT_LOOK: Look = { font: 'default', theme: 'midnight', fx: 'auto', gender: 'neutral', view: 'close', age: 'adult', art: 'color' }

// How close the mascot is framed: the whole figure, then the body and the head inside it.
export const VIEWS: Record<string, { frame: string; body: string; head: string }> = {
  close: { frame: 'translate(4 7) scale(1.3)', body: 'translate(0 7)', head: 'translate(2 0) scale(0.96)' },
  bust: { frame: 'translate(12 8) scale(1.12)', body: 'translate(0 1)', head: 'translate(7 2) scale(0.86)' },
  half: { frame: 'translate(10 6.2) scale(1.12)', body: 'translate(0 -8)', head: 'translate(14 6) scale(0.72)' },
}

// Vietnamese Lunar New Year's Day, as [year, month, day]. Extend when it runs out.
const TET: [number, number, number][] = [[2026, 2, 17], [2027, 2, 6], [2028, 1, 26], [2029, 2, 13], [2030, 2, 2], [2031, 1, 23], [2032, 2, 11], [2033, 1, 31], [2034, 2, 19], [2035, 2, 8]]

// The animal of the lunar year a day falls in; the year turns on Tet. 1900 + 12n is a rat year.
const ZODIAC = ['rat', 'buffalo', 'tiger', 'cat', 'dragon', 'snake', 'horse', 'goat', 'monkey', 'rooster', 'dog', 'pig']

export const zodiac = (now: Date) => {
  const year = now.getFullYear()
  const tet = TET.find(([y]) => y === year)
  // without a listed date, take early February as the turn of the year
  const [, month, day] = tet ?? [year, 2, 5]
  const lunar = now < new Date(year, month - 1, day) ? year - 1 : year
  return ZODIAC[(((lunar - 4) % 12) + 12) % 12]!
}

// What `auto` shows on a given day (local time): Tet from a week before to 5 days after,
// New Year from Dec 30 to Jan 3, Christmas from Dec 15 to 29, stars otherwise.
export const season = (now: Date) => {
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  const isTet = TET.some(([y, m, d]) => {
    const days = (today - Date.UTC(y, m - 1, d)) / 86_400_000
    return days >= -7 && days <= 5
  })
  if (isTet) return 'tet'
  const month = now.getMonth() + 1
  const day = now.getDate()
  if ((month === 12 && day >= 30) || (month === 1 && day <= 3)) return 'newyear'
  if (month === 12 && day >= 15) return 'noel'
  return 'stars'
}

// Weather and holidays bring their own sky, whatever color theme is picked.
const SKIES: Record<string, [string, string, string]> = {
  storm: ['#0f141d', '#222b3a', '#141a26'],
  lightning: ['#0d0a24', '#1b1446', '#0b0f2a'],
  sunny: ['#0a3a63', '#11537d', '#0b446c'],
  tet: ['#4a080c', '#630d12', '#3f0910'],
  noel: ['#05211a', '#0a2d22', '#2a0b11'],
  newyear: ['#070a24', '#1a1040', '#0a1830'],
}

const BOLT = 'M0 0L-12 40H-2L-10 74L16 28H4L14 0Z'

// A short double flash once per `period` seconds, kept faint and far apart.
const flash = (period: number, begin: number, peak: number) =>
  `<animate attributeName="opacity" values="0;0;${peak};0.05;${peak};0;0" keyTimes="0;0.6;0.62;0.65;0.67;0.72;1" dur="${period}s" begin="${begin}s" repeatCount="indefinite"/>`

const bolts = (width: number, height: number) =>
  [200, 470, 720]
    .map((x, i) => `<g opacity="0"><rect x="${x - 150}" width="300" height="${height}" fill="#c7d2fe" opacity="0.08"/><path d="${BOLT}" transform="translate(${x % width} 8) scale(1.15)" fill="#fef08a"/>${flash(4 + i, i * 1.3, 0.9)}</g>`)
    .join('')

const downpour = (width: number, height: number, count: number, slant: number, dur: number, color: string) =>
  Array.from({ length: count }, (_, i) => `<path d="M${(i * 83) % (width + 80)} -16l${-slant / 5} 14" stroke="${color}" stroke-width="1.4" opacity="0.55"><animateTransform attributeName="transform" type="translate" values="0 0;${-slant} ${height + 30}" dur="${(dur + (i % 5) * 0.07).toFixed(2)}s" begin="-${(i % 9) / 10}s" repeatCount="indefinite"/></path>`).join('')

const cloud = (x: number, y: number, size: number, color: string, dur: number) =>
  `<g><path transform="translate(${x} ${y}) scale(${size})" d="M-30 8q-2-14 14-13 6-13 22-7 14-6 20 6 14 0 12 14Z" fill="${color}">  </path><animateTransform attributeName="transform" type="translate" values="0 0;40 0;0 0" dur="${dur}s" repeatCount="indefinite"/></g>`

const fireworks = (width: number, colors: string[]) =>
  [90, 260, 410, 560, 700, 860]
    .map((x, i) => {
      const color = colors[i % colors.length]!
      const rays = Array.from({ length: 12 }, (_, k) => {
        const a = (k * Math.PI) / 6
        return `M${(Math.cos(a) * 8).toFixed(1)} ${(Math.sin(a) * 8).toFixed(1)}L${(Math.cos(a) * 22).toFixed(1)} ${(Math.sin(a) * 22).toFixed(1)}`
      }).join('')
      const dur = 2.2 + (i % 3) * 0.5
      return `<g transform="translate(${x % width} ${26 + ((i * 23) % 46)})"><g><path d="${rays}" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3 4"/><animateTransform attributeName="transform" type="scale" values="0.1;1.2;1.45" dur="${dur}s" begin="-${i * 0.6}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0.9;0" dur="${dur}s" begin="-${i * 0.6}s" repeatCount="indefinite"/></g></g>`
    })
    .join('')

const falling = (width: number, height: number, count: number, shape: (i: number) => string) =>
  Array.from({ length: count }, (_, i) => `<g transform="translate(${(i * 127) % width} -12)"><g>${shape(i)}<animateTransform attributeName="transform" type="translate" values="0 0;-30 ${height + 26}" dur="${5 + ((i * 7) % 5)}s" begin="-${(i * 11) % 10}s" repeatCount="indefinite"/></g></g>`).join('')

const blossom = (petal: string, heart: string) =>
  [0, 72, 144, 216, 288].map(a => `<ellipse cy="-3.6" rx="2.6" ry="3.6" fill="${petal}" transform="rotate(${a})"/>`).join('') + `<circle r="1.8" fill="${heart}"/>`

const scene = (fx: string, width: number, height: number): string => {
  if (fx === 'storm')
    return `${cloud(140, 8, 1.5, '#475569', 9)}${cloud(430, 4, 1.9, '#334155', 12)}${cloud(760, 9, 1.6, '#475569', 10)}${downpour(width, height, 80, 90, 0.55, '#93c5fd')}${bolts(width, height)}`
  if (fx === 'lightning') return `${cloud(200, 4, 1.6, '#312e81', 11)}${cloud(470, 2, 1.4, '#3730a3', 9)}${cloud(720, 5, 1.7, '#312e81', 13)}${bolts(width, height)}`
  if (fx === 'sunny') {
    const rays = Array.from({ length: 12 }, (_, i) => `<path d="M0-30V-46" transform="rotate(${i * 30})"/>`).join('')
    return `<g transform="translate(${width - 40} 14)"><circle r="44" fill="#fde047" opacity="0.25"><animate attributeName="r" values="34;52;34" dur="3s" repeatCount="indefinite"/></circle><g stroke="#fde047" stroke-width="4" stroke-linecap="round">${rays}<animateTransform attributeName="transform" type="rotate" values="0;360" dur="18s" repeatCount="indefinite"/></g><circle r="22" fill="#facc15"/></g>${cloud(150, 12, 1.1, '#e0f2fe', 14)}${cloud(470, 90, 1.3, '#bae6fd', 18)}${cloud(700, 6, 0.9, '#f0f9ff', 11)}`
  }
  if (fx === 'tet')
    return `${fireworks(width, ['#fde047', '#fb923c', '#fbbf24'])}${falling(width, height, 30, i => (i % 2 ? blossom('#fbcfe8', '#f43f5e') : blossom('#fde047', '#ea580c')))}`
  if (fx === 'noel') {
    const tree = (x: number) => `<g transform="translate(${x} ${height})"><path d="M0-52L14-30H7L20-12H11L24 0H-24L-11-12H-20L-7-30H-14Z" fill="#15803d"/><path d="M0-60l2.5 6h6l-5 4 2 6-5.500-3.500-5.500 3.500 2-6-5-4h6Z" fill="#fde047"/></g>`
    return `${tree(175)}${tree(432)}${tree(690)}${tree(940)}${falling(width, height, 46, i => `<circle r="${1.2 + (i % 3) * 0.8}" fill="#fff" opacity="0.8"/>`)}`
  }
  if (fx === 'newyear')
    return `${fireworks(width, ['#f472b6', '#38bdf8', '#a3e635', '#fde047', '#c084fc'])}${falling(width, height, 30, i => `<rect x="-2" y="-3" width="4" height="7" fill="${['#f472b6', '#38bdf8', '#fde047', '#a3e635'][i % 4]}"><animateTransform attributeName="transform" type="rotate" values="0;360" dur="${1 + (i % 4) * 0.4}s" repeatCount="indefinite"/></rect>`)}`
  return ''
}

// Holiday trimmings drawn over everything, only in the strip above the cards.
export const trimmings = (fx: string, width: number) => {
  const wire = `<path d="M0 1${'q40 8 80 0t80 0'.repeat(Math.ceil(width / 160))}" fill="none" stroke="#713f12" stroke-width="1.2"/>`
  const hang = (count: number, draw: (i: number) => string) =>
    Array.from({ length: count }, (_, i) => `<g transform="translate(${20 + i * 40} ${i % 2 ? 2 : 5})">${draw(i)}</g>`).join('')
  const dim = (inner: string) => `<g opacity="0.7">${inner}</g>`
  if (fx === 'tet')
    return dim(wire + hang(24, i => i % 3 === 2
      ? '<rect x="-4" y="0" width="8" height="10" rx="1" fill="#ef4444" stroke="#fde047"/><circle cy="4" r="2" fill="#fde047"/>'
      : `<g><ellipse cy="5" rx="6" ry="5" fill="#ef4444" stroke="#fde047" stroke-width="1.2"/><path d="M-3 0h6M-3 10h6M0 10v4" stroke="#fde047" stroke-width="1.4"/><animateTransform attributeName="transform" type="rotate" values="-8;8;-8" dur="${3 + (i % 3) * 0.4}s" repeatCount="indefinite"/></g>`))
  if (fx === 'noel' || fx === 'newyear')
    return dim(wire + hang(24, i => {
      const color = ['#f43f5e', '#fde047', '#22d3ee', '#4ade80'][i % 4]
      return `<circle cy="4" r="3.6" fill="${color}"><animate attributeName="opacity" values="1;0.25;1" dur="2.6s" begin="-${(i % 4) * 0.65}s" repeatCount="indefinite"/></circle>`
    }))
  return ''
}

const particles = (fx: string, theme: Theme, width: number, height: number, speed: number) => {
  const each = (count: number, draw: (i: number, color: string, begin: number) => string) =>
    Array.from({ length: count }, (_, i) => draw(i, theme.dots[i % 4]!, -((i * 11) % 10))).join('')
  const time = (base: number, i: number, spread: number) => Number(((base + ((i * 13) % spread)) * speed).toFixed(2))
  const spot = (i: number, step: number) => (i * step) % width

  if (fx === 'stars')
    return each(26, (i, color, begin) => `<rect x="${width}" y="${6 + ((i * 37) % 92)}" width="${4 + ((i * 7) % 18)}" height="1.6" rx="0.8" fill="${color}" opacity="0.55">${anim('x', `${width};-30`, time(5, i, 9), begin)}</rect>`)
  if (fx === 'snow')
    return each(40, (i, _, begin) => `<g transform="translate(${spot(i, 97)} 0)"><circle cy="-6" r="${1.2 + (i % 3) * 0.7}" fill="#fff" opacity="0.7">${anim('cy', `-6;${height + 6}`, time(4, i, 5), begin)}${anim('cx', '0;9;-6;0', time(3, i, 4), begin)}</circle></g>`)
  if (fx === 'rain')
    return each(46, (i, color, begin) => `<path d="M${spot(i, 83) + 20} -14l-4 12" stroke="${color}" stroke-width="1.4" opacity="0.6">${move('translate', `0 0;-42 ${height + 26}`, 1)
      .replace('dur="1s"', `dur="${(0.7 + (i % 5) * 0.13) * speed}s" begin="${begin / 4}s"`)}</path>`)
  if (fx === 'bubbles')
    return each(28, (i, color, begin) => `<circle cx="${spot(i, 109)}" cy="${height + 10}" r="${3 + (i % 4) * 1.6}" fill="none" stroke="${color}" stroke-width="1.2" opacity="0.6">${anim('cy', `${height + 10};-10`, time(4, i, 6), begin)}</circle>`)
  if (fx === 'petals')
    return each(24, (i, color, begin) => `<g transform="translate(${spot(i, 127)} -12)"><g><path d="M0 0q6-6 10 0-2 8-10 0Z" fill="${color}" opacity="0.8">${move('rotate', '0 5 2;360 5 2', time(2, i, 4))}</path>${move('translate', `0 0;-55 ${height + 24}`, time(5, i, 5)).replace('repeatCount', `begin="${begin}s" repeatCount`)}</g></g>`)
  if (fx === 'fireflies')
    return each(24, (i, color, begin) => `<g transform="translate(${spot(i, 131) + 10} ${10 + ((i * 29) % 84)})"><circle r="2.6" fill="${color}">${anim('opacity', '0;1;0', time(2, i, 3), begin)}</circle>${move('translate', '0 0;14 -9;-8 6;0 0', time(6, i, 5)).replace('<animateTransform', '<animateTransform additive="sum"')}</g>`)
  if (fx === 'matrix')
    return each(40, (i, _, begin) => `<text x="${spot(i, 25) + 4}" y="-4" font-family="Consolas, monospace" font-size="13" fill="#4ade80" opacity="${0.3 + (i % 3) * 0.2}">${'01ﾊﾐﾋｰｳｼﾅﾓﾆ'[i % 11]}${anim('y', `-4;${height + 14}`, time(2, i, 4), begin)}</text>`)
  if (fx === 'aurora')
    return each(4, (i, color, begin) => `<ellipse cx="${120 + i * 240}" cy="${height / 2}" rx="190" ry="34" fill="${color}" opacity="0.14">${anim('cx', `${120 + i * 240};${260 + i * 200};${120 + i * 240}`, time(9, i, 5), begin)}${anim('ry', '22;52;22', time(5, i, 4), begin)}</ellipse>`)
  return ''
}

export const background = (look: Look, glow: string, speed: number, width: number, height: number) => {
  const theme = THEMES[look.theme] ?? THEMES.midnight!
  const [a, b, c] = SKIES[look.fx] ?? theme.bg
  const isStill = look.fx === 'none'
  const grid = Array.from({ length: 26 }, (_, i) => `<path d="M${i * 48} 0L${i * 48 - 40} ${height}"/>`).join('')
  return `<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="${a}">${isStill ? '' : anim('stop-color', `${a};${b};${c};${a}`, 14)}</stop>
<stop offset="1" stop-color="${b}">${isStill ? '' : anim('stop-color', `${b};${c};${a};${b}`, 14)}</stop>
</linearGradient>
<linearGradient id="sweep" x1="0" x2="1"><stop offset="0" stop-color="${glow}" stop-opacity="0"/><stop offset="0.5" stop-color="${glow}" stop-opacity="0.1"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></linearGradient>
<clipPath id="frame"><rect width="${width}" height="${height}" rx="14"/></clipPath>
</defs>
<g clip-path="url(#frame)">
<rect width="${width}" height="${height}" fill="url(#bg)"/>
<g stroke="${theme.grid}" stroke-width="1" opacity="0.14">${grid}${isStill ? '' : move('translate', '0 0;48 0', 3 * speed)}</g>
<g opacity="0.5">${particles(look.fx, theme, width, height, speed * 1.5)}${scene(look.fx, width, height)}</g>
${isStill ? '' : `<rect x="-220" width="220" height="${height}" fill="url(#sweep)">${anim('x', `-220;${width}`, 4.5 * speed)}</rect>`}
</g>`
}
