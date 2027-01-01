// The row of small figures under the three meters, and the shorter cards that make room for it.

export type ChipKind = 'model' | 'cache' | 'cost' | 'time' | 'turns'
export const CHIP_KINDS: ChipKind[] = ['model', 'cache', 'cost', 'time', 'turns']
export type Chip = { kind: ChipKind; value: string; state?: 'warm' | 'cold' }

const LOOK: Record<ChipKind, { label: string; color: string; width: number; icon: string }> = {
  model: { label: 'Model', color: '#c084fc', width: 236, icon: '<path d="M12 3l9 9-9 9-9-9Z"/>' },
  cache: { label: 'Cache', color: '#a5b4fc', width: 126, icon: '<path d="M13 2L4 14h7l-1 8 9-12h-7Z"/>' },
  cost: { label: 'Est.', color: '#facc15', width: 104, icon: '<path d="M12 3v18M16 7H10.500a2.500 2.500 0 000 5h3a2.500 2.500 0 010 5H8"/>' },
  time: { label: 'Time', color: '#38bdf8', width: 120, icon: '<path d="M7 3h10M7 21h10M8 3c0 5 8 7 8 9s-8 4-8 9M16 3c0 5-8 7-8 9s8 4 8 9"/>' },
  turns: { label: 'Turns', color: '#4ade80', width: 96, icon: '<path d="M4 12a8 8 0 0114-5l2 2M20 4v5h-5M20 12a8 8 0 01-14 5l-2-2M4 20v-5h5"/>' },
}

const stroked = (icon: string, color: string, x: number, y: number, scale: number) =>
  `<g transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${icon}</g>`

// Solid shapes, so they read at this size: a flame while the cache is warm, ice once it is cold.
const FLAME = `<g transform="scale(0.7)"><path d="M13 1C14 7 20 9 20 16c0 5-4 8-8 8s-8-3-8-8c0-4 2-6 4-8 0 3 1 4 3 5-1-4 0-8 2-12Z" fill="#fb923c"/><path d="M12 12c3 3 5 5 5 8 0 2-2 4-5 4s-5-2-5-4c0-3 3-4 5-8Z" fill="#fde047"/></g>`
const ICE = `<g transform="scale(0.72)" fill="none" stroke="#7dd3fc" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1v22M2.500 6.500l19 11M21.500 6.500l-19 11M8.500 3l3.500 3 3.500-3M8.500 21l3.500-3 3.500 3M3 11l4 1-4 1M21 11l-4 1 4 1"/></g>`

// Each chip lives under one of the three cards and never crosses into the next.
const COLUMNS: ChipKind[][] = [['model'], ['cache', 'cost'], ['time', 'turns']]
const CARD_WIDTH = 236

export const chipRow = (chips: Chip[], size: number) => {
  const gap = 6
  return COLUMNS.map((kinds, column) => {
    const here = chips.filter(c => kinds.includes(c.kind))
    const base = here.reduce((sum, c) => sum + LOOK[c.kind].width, 0)
    let x = 224 + column * 242
    return here
      .map((c, i) => {
        const look = LOOK[c.kind]
        // the last chip of a column takes what is left, so its edge meets the card's
        const w = i === here.length - 1 ? 224 + column * 242 + CARD_WIDTH - x : Math.round((look.width / base) * (CARD_WIDTH - gap * (here.length - 1)))
        const value = `<text x="${w - 9}" y="16.500" font-size="${(14 * size).toFixed(1)}" font-weight="700" fill="#f8fafc" text-anchor="end">${c.value}</text>`
        const mark = c.state === 'warm' ? `<g transform="translate(${w - 62} 3)">${FLAME}</g>` : c.state === 'cold' ? `<g transform="translate(${w - 26} 3)">${ICE}</g>` : ''
        const out = `<g transform="translate(${x} 89)"><rect width="${w}" height="23" rx="6" fill="#020617" opacity="0.5"/>
${stroked(look.icon, look.color, 8, 4.5, 0.6)}<text x="25" y="16" font-size="${(12 * size).toFixed(1)}" fill="#94a3b8">${look.label}</text>${mark}${value}</g>`
        x += w + gap
        return out
      })
      .join('')
  }).join('')
}

type Card = { label: string; color: string; percent: number | null; detail: string; hint?: string }

// A meter card squeezed to two thirds of its height.
export const slimCard = (m: Card, icon: string, x: number, size: number, card: string) => {
  const fill = Math.max(0, Math.min(100, m.percent ?? 0))
  const px = (n: number) => (n * size).toFixed(1)
  return `<g transform="translate(${x} 0)" paint-order="stroke" stroke-linejoin="round"><rect x="-10" y="18" width="236" height="66" rx="6" fill="${card}" opacity="0.5"/>
${stroked(icon, m.color, 0, 25, 0.8)}<text x="27" y="40" font-size="${px(15)}" font-weight="700" fill="#f8fafc">${m.label}</text>
<text x="222" y="41" font-size="${px(19)}" font-weight="800" text-anchor="end" fill="${m.color}">${m.percent === null ? '--' : `${Math.round(fill)}%`}</text>
<rect y="49" width="222" height="7" rx="2" fill="#334155"/><rect y="49" width="${2.22 * fill}" height="7" rx="2" fill="${m.color}"/>
<text y="76" font-size="${px(15)}" font-weight="400" fill="#ffffff">${m.detail || 'No data yet'}</text>
${m.hint ? `<rect x="150" y="63" width="72" height="18" rx="5" fill="${m.color}"/><text x="186" y="76" font-size="${px(13)}" font-weight="400" text-anchor="middle" fill="#0f172a" stroke="none">${m.hint}</text>` : ''}</g>`
}

// "claude-sonnet-5-6" as a person says it: "Sonnet 5.6".
export const modelName = (id: string) => {
  const [family = id, ...version] = id.replace(/\[.*\]$/, '').replace(/^claude-/, '').replace(/-\d{8}$/, '').split('-')
  return `${family.charAt(0).toUpperCase()}${family.slice(1)}${version.length ? ` ${version.join('.')}` : ''}`
}

export const span = (ms: number) => {
  const minutes = Math.max(0, Math.floor(ms / 60_000))
  return minutes >= 60 ? `${Math.floor(minutes / 60)}h ${minutes % 60}m` : `${minutes}m`
}

export const clock = (at: number) => {
  const d = new Date(at)
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}
