// The whole band as one animated SVG: background, mecha head with moods, three meters.
import type { Look, Mood } from '../types'
import { background, DEFAULT_LOOK, FONTS, THEMES, trimmings, VIEWS } from './style'
import { DEFAULT_SKIN, EXTRA_PEOPLE, EXTRA_SKINS } from './extra'
import { anim, BASE_SKINS, move } from './skins'
import { chipRow, slimCard } from './chips'
import type { Chip } from './chips'
import { body, face, headwear, holiday } from './costume'
import { DRAWN } from './drawn'
import type { Drawn } from './drawn'
import { HEROES } from './moba'
import { AGES, PEOPLE } from './people'
import type { Age, Person } from './people'
import type { Gender } from './costume'

const CAST: Record<string, Person> = { ...DRAWN, ...EXTRA_PEOPLE, ...PEOPLE, ...HEROES }
const MECHA = { ...EXTRA_SKINS, ...BASE_SKINS }
export const SKINS: Record<string, unknown> = { ...MECHA, ...CAST }

// every theme and the mascots it holds, the first being the one a theme switch picks
export const CASTS: Record<string, string[]> = { mecha: Object.keys(MECHA) }
for (const [name, p] of Object.entries(CAST)) (CASTS[p.theme] ??= []).push(name)
export { DEFAULT_SKIN }

export const WIDTH = 960
export const HEIGHT = 116

export type Meter = { label: string; icon: 'chip' | 'clock' | 'calendar'; color: string; percent: number | null; detail: string; hint?: string }

const MOOD_COLOR: Record<Mood, string> = { idle: '#2dd4bf', typing: '#38bdf8', working: '#fb923c', happy: '#a3e635', curious: '#facc15', error: '#f87171', praised: '#f472b6', sad: '#60a5fa', sleepy: '#a5b4fc' }

const head = (mood: Mood, picked: string, outfit: string, gender: Gender, view: string, age: string, line: string) => {
  const at = VIEWS[view] ?? VIEWS.close!
  // the pilot pair has a mascot of each gender
  const skin = gender === 'female' && picked === 'mecha-boy' ? 'mecha-girl' : gender === 'male' && picked === 'mecha-girl' ? 'mecha-boy' : picked
  const color = MOOD_COLOR[mood]
  const motion: Record<Mood, string> = {
    idle: move('translate', '0 0;0 -2;0 0', 2.8),
    typing: move('translate', '0 0;0 2;0 0', 1.6),
    working: move('translate', '-1.2 0;1.2 0;-1.2 0', 0.25),
    happy: move('translate', '0 0;0 -5;0 0;0 -2;0 0', 1.4),
    curious: move('rotate', '0 50 70;11 50 70;11 50 70;0 50 70', 3),
    error: move('translate', '-2 0;2 0;-2 0', 0.5),
    praised: move('translate', '0 0;0 -7;0 0', 0.55),
    sad: move('rotate', '-5 50 80;-7 50 80;-5 50 80', 3.5),
    sleepy: move('rotate', '0 50 80;8 50 80;8 50 80;0 50 80', 4),
  }
  const who = CAST[skin]
  if (who && 'dressed' in who) {
    const isFixed = who.theme === 'moba' // arena heroes keep their own gender, age and gear
    const sex = gender === 'neutral' || isFixed ? who.lean : gender
    const years: Age = !isFixed && AGES.includes(age as Age) ? (age as Age) : 'adult'
    const dress = isFixed ? '' : outfit
    return `<g>${motion[mood]}<g transform="${at.head}">${(who as Drawn).dressed(sex, years, mood, dress, line === 'ink')}${line === 'ink' ? '' : headwear(sex, dress)}</g></g>`
  }
  if (who?.still) return `<g>${motion[mood]}<g transform="${at.head}">${who.head(who.lean, 'adult', mood)}</g></g>`
  if (who) {
    const sex = gender === 'neutral' ? who.lean : gender
    const years: Age = AGES.includes(age as Age) ? (age as Age) : 'adult'
    const ageless = who.theme === 'alien' || who.theme === 'moba'
    const dressed = ageless ? '' : holiday(sex, outfit, '#ffd9bb')
    return `<g>${motion[mood]}<g transform="${at.body}">${dressed || who.body(sex, years, mood)}</g><g transform="${at.head}">${who.head(sex, years, mood)}${headwear(sex, outfit)}</g></g>`
  }
  const draw = MECHA[skin] ?? MECHA.scout!
  return `<g>${motion[mood]}<g transform="${at.body}">${body(skin, gender, outfit, color, mood)}</g><g transform="${at.head}">${draw(mood, color)}${face(gender, skin)}${headwear(gender, outfit)}</g></g>`
}

// Flat symbol floating beside the head, one per mood.
const badge = (mood: Mood) => {
  if (mood === 'typing')
    return `<g fill="#22d3ee">${[0, 1, 2].map(i => `<circle cx="${166 + i * 8}" cy="24" r="2.8">${anim('cy', '24;17;24;24', 1.2, i * 0.2)}</circle>`).join('')}</g>`
  if (mood === 'working')
    return `<g transform="translate(174 24)"><g fill="none" stroke="#fb923c" stroke-width="3"><circle r="6"/><path d="M0-11V-7M0 7V11M-11 0H-7M7 0H11M-8-8L-5-5M5 5L8 8M8-8L5-5M-5 5L-8 8"/>${move('rotate', '0;360', 1.6)}</g></g>`
  if (mood === 'happy')
    return `<g transform="translate(174 24)"><circle r="10" fill="#22c55e"/><path d="M-5 0l3.5 4L5-4" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>${anim('opacity', '0.6;1;0.6', 1.2)}</g>`
  if (mood === 'curious')
    return `<g transform="translate(174 26)"><g><circle r="11" fill="#facc15"/><text y="5.5" text-anchor="middle" font-size="16" font-weight="800" fill="#422006">?</text>${move('translate', '0 0;0 -6;0 0', 0.9)}</g></g>`
  if (mood === 'error')
    return `<g transform="translate(174 24)"><path d="M0-11L12 9H-12Z" fill="#f87171"/><path d="M0-4V2M0 5.5v.5" stroke="#450a0a" stroke-width="2.6" stroke-linecap="round"/></g>`
  if (mood === 'praised')
    return `<g fill="#fb7185">${[0, 1, 2].map(i => `<g><path d="M0 5C-10-2-5-9 0-4 5-9 10-2 0 5Z"/>${move('translate', `${162 + i * 12} 34;${162 + i * 12} 14`, 1.2 + i * 0.3)}</g>`).join('')}</g>`
  if (mood === 'sad')
    return `<g transform="translate(174 24)" fill="#60a5fa"><path d="M-10 0q0-9 9-7 4-7 10-1 8 0 5 8Z"/><path d="M-5 4l-2 6M2 4l-2 6M9 4l-2 6" stroke="#93c5fd" stroke-width="2" stroke-linecap="round">${anim('opacity', '0.2;1;0.2', 0.9)}</path></g>`
  if (mood === 'sleepy')
    return `<g fill="#c7d2fe" font-weight="800">${[0, 1, 2].map(i => `<text x="${162 + i * 10}" y="${34 - i * 9}" font-size="${11 + i * 3}">z${anim('opacity', '0.2;1;0.2', 2.4, i * 0.5)}</text>`).join('')}</g>`
  return `<path transform="translate(174 24)" d="M0-9L2.5-2.5L9 0L2.5 2.5L0 9L-2.5 2.5L-9 0L-2.5-2.5Z" fill="#c084fc">${anim('opacity', '0.2;1;0.2', 2.4)}</path>`
}

const caption: Record<Mood, string> = { praised: 'Yay!', sad: 'Sorry…', sleepy: 'Yawn…', idle: 'Standing by', typing: 'Listening…', working: 'Working…', happy: 'All done', curious: 'Your turn?', error: 'Uh-oh' }

const icons = {
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
}

const meter = (m: Meter, x: number, w: number, size: number, card: string) => {
  const px = (n: number) => Number((n * size).toFixed(1))
  const fill = Math.max(0, Math.min(100, m.percent ?? 0))
  const bar = (w * fill) / 100
  return `<g transform="translate(${x} 0)" paint-order="stroke" stroke-linejoin="round">
<rect x="-10" y="14" width="${w + 20}" height="82" rx="10" fill="${card}" opacity="0.5"/>
<g transform="translate(0 25)" fill="none" stroke="${m.color}" stroke-width="2.2" stroke-linecap="round">${icons[m.icon]}</g>
<text x="32" y="43" stroke="#020617" stroke-width="2.5" font-size="${px(17)}" font-weight="700" fill="#f8fafc">${m.label}</text>
<text x="${w}" y="44" stroke="#020617" stroke-width="2.5" font-size="${px(22)}" font-weight="800" text-anchor="end" fill="${m.color}">${m.percent === null ? '--' : `${Math.round(fill)}%`}</text>
<rect y="55" width="${w}" height="8" rx="4" fill="#334155"/>
<rect y="55" width="${bar}" height="8" rx="4" fill="${m.color}">${anim('opacity', '1;0.65;1', 2)}</rect>
<text y="84" stroke="#020617" stroke-width="2.5" font-size="${px(17)}" font-weight="400" fill="#ffffff">${m.detail || 'No data yet'}</text>
${m.hint ? `<rect x="${w - 76}" y="70" width="76" height="19" rx="5" fill="${m.color}"/><text x="${w - 38}" y="84" font-size="${px(14)}" font-weight="400" text-anchor="middle" fill="#0f172a" stroke="none">${m.hint}</text>` : ''}
</g>`
}

export const banner = (mood: Mood, meters: Meter[], skin = DEFAULT_SKIN, look: Look = DEFAULT_LOOK, chips: Chip[] = []) => {
  const font = FONTS[look.font] ?? FONTS.default!
  const theme = THEMES[look.theme] ?? THEMES.midnight!
  const glow = mood === 'idle' ? '#818cf8' : MOOD_COLOR[mood]
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}" font-family="${font.family}">
${background(look, glow, mood === 'working' ? 0.35 : 1, WIDTH, HEIGHT)}
<g clip-path="url(#frame)"><g transform="${(VIEWS[look.view] ?? VIEWS.close!).frame}">${head(mood, skin, look.fx, look.gender as Gender, look.view, look.age, look.art)}</g></g>
${badge(mood)}
<text x="177" y="66" font-size="14" font-weight="700" text-anchor="middle" fill="${glow}">${caption[mood]}</text>
${chips.length
  ? meters.map((m, i) => slimCard(m, icons[m.icon], 234 + i * 242, font.scale, theme.card)).join('') + chipRow(chips, font.scale)
  : `<g transform="translate(0 6)">${meters.map((m, i) => meter(m, 234 + i * 242, 222, font.scale, theme.card)).join('')}</g>`}
${trimmings(look.fx, WIDTH)}
</svg>`
}
