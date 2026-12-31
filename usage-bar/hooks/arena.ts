// Our own arena heroes, in the manner of battle-game portraits: heavy silhouettes,
// armor and beasts, a coloured backlight and hard rim light. Drawn in 200 x 200 and
// shown in the usual head box. Each keeps its own gender, age and gear.
import type { Person } from './people'
import type { Mood } from '../types'

const loop = 'repeatCount="indefinite"'
const animate = (attr: string, values: string, dur: number, begin = 0) => `<animate attributeName="${attr}" values="${values}" dur="${dur}s" begin="${begin}s" ${loop}/>`
const grad = (id: string, stops: string[], x2 = 0.6, y2 = 1) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map((c, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
const line = (d: string, color: string, width: number, opacity = 1) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"/>`
const shape = (d: string, fill: string, edge = '#0b0810', width = 2.2) => `<path d="${d}" fill="${fill}" stroke="${edge}" stroke-width="${width}" stroke-linejoin="round"/>`
const flat = (d: string, fill: string, opacity = 1) => `<path d="${d}" fill="${fill}" opacity="${opacity}"/>`
const both = (s: string) => `${s}<g transform="translate(200 0) scale(-1 1)">${s}</g>`

// The light behind the hero.
const aura = (id: string, color: string) =>
  `<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="0.85"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient><circle cx="100" cy="96" r="104" fill="url(#${id})">${animate('r', '94;108;94', 3.2)}</circle>`

// Burning eyes, centred on x = 100 -/+ gap, that still tell the mood.
const eyes = (mood: Mood, color: string, y: number, gap: number, size = 1) => {
  const at = [100 - gap, 100 + gap]
  const w = 13 * size
  const strokes = (d: (x: number, s: number) => string, c = color) => line(at.map((x, i) => d(x, i ? -1 : 1)).join(''), c, 5 * size)
  const glow = at.map(x => `<ellipse cx="${x}" cy="${y}" rx="${w * 1.7}" ry="${w}" fill="${color}" opacity="0.22"/>`).join('')
  if (mood === 'happy') return glow + strokes(x => `M${x - w} ${y + 4}q${w}-${13 * size} ${2 * w} 0`)
  if (mood === 'sleepy') return strokes(x => `M${x - w} ${y}q${w} ${7 * size} ${2 * w} 0`)
  if (mood === 'error') return strokes(x => `M${x - 8} ${y - 8}l16 16M${x + 8} ${y - 8}l-16 16`, '#ff4d4d')
  if (mood === 'praised') return at.map(x => `<path d="M${x} ${y + 11}c-22-14-12-30 0-18 12-12 22 4 0 18Z" fill="#ff4d7d">${animate('opacity', '1;0.6;1', 0.7)}</path>`).join('')
  if (mood === 'sad') return glow + strokes((x, s) => `M${x - w} ${y + 5 * s}L${x + w} ${y - 5 * s}`)
  const tall = mood === 'working' ? 3.5 : 6.5
  const two = at.map((x, i) => {
    const s = i ? -1 : 1
    const h = (mood === 'curious' && i ? 2 : tall) * size
    return `<path d="M${x - s * w} ${y - h}L${x + s * w} ${y + h * 0.4}Q${x} ${y + h * 1.5} ${x - s * w} ${y - h}Z" fill="${color}"/><circle cx="${x}" cy="${y}" r="${h * 0.35}" fill="#fff"/>`
  }).join('')
  return `<g>${glow}${two}${animate('opacity', '1;0.6;1', mood === 'working' ? 0.35 : 2.6)}</g>`
}

const embers = (color: string) =>
  [[30, 60], [170, 46], [46, 150], [158, 138], [100, 8]]
    .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${color}">${animate('cy', `${y};${y! - 26}`, 2.2, i * 0.45)}${animate('opacity', '0;1;0', 2.2, i * 0.45)}</circle>`)
    .join('')

// ---- masked blade ------------------------------------------------------

const duelist = (mood: Mood) => `<defs>${grad('steel', ['#f1f5f9', '#8592a6', '#2b3444'])}${grad('cloth', ['#1f6f5c', '#0b2b25'])}${grad('leather', ['#5a3a28', '#1d0f0a'])}</defs>${aura('au', '#10b981')}
${both(shape('M18 4Q2 60 44 130L58 122Q28 68 34 14Z', 'url(#steel)') + line('M24 14Q14 60 46 120', '#ffffff', 1.6, 0.7) + shape('M40 128l26-12 8 12-26 14Z', 'url(#leather)'))}
${shape('M22 210L34 162Q62 140 100 146Q138 140 166 162L178 210Z', 'url(#cloth)')}${both(shape('M14 186Q14 146 66 146L76 170Q48 168 40 194Z', 'url(#steel)') + shape('M18 168l-14-20 30 10Z', 'url(#steel)'))}
${shape('M100 14C58 14 36 50 40 100L48 152L76 132L124 132L152 152L160 100C164 50 142 14 100 14Z', 'url(#cloth)')}
${shape('M100 40Q138 44 140 90L132 134L100 164L68 134L60 90Q62 44 100 40Z', 'url(#steel)')}
${flat('M100 40Q138 44 140 90L132 134L100 164Z', '#0b0810', 0.22)}${shape('M62 82L94 94L100 108L106 94L138 82L134 104L106 116L100 126L94 116L66 104Z', '#10131c')}
${eyes(mood, '#34f5c0', 100, 22)}
${line(mood === 'happy' || mood === 'praised' ? 'M84 140q16 12 32 0' : mood === 'sad' || mood === 'error' ? 'M86 148q14-10 28 0' : 'M88 142h24M92 150h16', '#10131c', 3)}
${shape('M96 42Q92 4 128 2Q178 0 188 44Q160 20 138 30Q152 40 150 56Q130 30 104 44Z', '#b91c1c')}${line('M106 30Q130 8 170 24', '#ff7a7a', 2)}
${line('M62 66L100 52L138 66', '#e2a93c', 4)}${line('M76 46Q56 62 54 96', '#ffffff', 2, 0.6)}`

// ---- frost witch: horned ice crown over a frozen face ------------------

const rime = (mood: Mood) => `<defs>${grad('ice', ['#ffffff', '#8fd3ff', '#1d5fa8'])}${grad('frost', ['#cfe8fb', '#7aa6d6', '#3b5a8c'])}${grad('robe', ['#1e3a8a', '#0a1230'])}</defs>${aura('au', '#38bdf8')}
${shape('M14 210L32 158Q64 138 100 146Q136 138 168 158L186 210Z', 'url(#robe)')}
${both(shape('M20 172L2 120L30 138L34 100L52 140L66 130L70 170L44 188Z', 'url(#ice)') + line('M8 126L40 176M34 108L52 160', '#ffffff', 1.6, 0.8))}
${shape('M58 66Q56 40 100 36Q144 40 142 66L140 112Q128 150 100 162Q72 150 60 112Z', 'url(#frost)')}
${flat('M100 36Q144 40 142 66L140 112Q128 150 100 162Z', '#0b1440', 0.25)}${flat('M62 96L90 112L72 130ZM138 96L110 112L128 130Z', '#31528a', 0.55)}
${both(line('M66 82Q80 76 94 90', '#14264d', 5))}${eyes(mood, '#7ef9ff', 100, 22)}
${line('M100 106l-6 20 6 3', '#31528a', 2.4)}
${mood === 'happy' || mood === 'praised' ? shape('M82 136q18 18 36 0q-18 5-36 0Z', '#0f1f45') : line(mood === 'sad' || mood === 'error' ? 'M86 146q14-10 28 0' : 'M86 140q14 5 28 0', '#14264d', 4)}
${shape('M52 72L34 30L20 -6L48 22L58 4L70 36L84 16L100 -12L116 16L130 36L142 4L152 22L180 -6L166 30L148 72Q126 52 100 52Q74 52 52 72Z', 'url(#ice)')}
${line('M24 2L58 58M100 -4v48M176 2L142 58', '#ffffff', 2, 0.85)}${shape('M100 40l12 16-12 18-12-18Z', '#22d3ee', '#083344')}
${both(line('M58 90Q44 130 30 156', '#dff4ff', 6, 0.8) + line('M64 104Q56 140 48 164', '#9fd8ff', 4, 0.8))}${embers('#dff4ff')}`

// ---- falcon-headed hunter ----------------------------------------------

const falconer = (mood: Mood) => `<defs>${grad('plume', ['#c98a4a', '#7a4319', '#2e1607'])}${grad('pale', ['#fff8e7', '#d9c29a'])}${grad('beak', ['#ffe08a', '#e08a12', '#7a3d05'])}${grad('hide', ['#4d6b2f', '#1c2a10'])}</defs>${aura('au', '#d97706')}
${line('M178 6Q214 96 170 200', '#8a5a2b', 9)}${line('M178 6L170 200', '#e5e7eb', 1.4)}
${shape('M16 210L32 164Q62 144 100 150Q138 144 168 164L184 210Z', 'url(#hide)')}${line('M46 164L132 210', '#6b3a16', 12)}${line('M46 164L132 210', '#f0c27a', 1.6, 0.7)}
${both(shape('M30 176l-24-6 20 20-18 6 26 10 22-28Z', 'url(#plume)'))}
${shape('M100 16C60 16 42 50 44 92L30 130L52 118L44 150L68 130L70 164L100 142L130 164L132 130L156 150L148 118L170 130L156 92C158 50 140 16 100 16Z', 'url(#plume)')}
${shape('M100 40C76 40 60 58 60 88Q62 122 100 146Q138 122 140 88C140 58 124 40 100 40Z', 'url(#pale)')}
${both(shape('M58 76Q74 58 98 82L94 104Q72 108 60 96Z', '#3b1d08') + line('M70 104q-6 18-20 28', '#3b1d08', 6))}
${eyes(mood, '#ffb000', 88, 22, 0.95)}${both(line('M56 70Q78 62 98 80', '#2e1607', 7))}
${mood === 'happy' || mood === 'praised' || mood === 'sleepy' ? shape('M84 118Q100 160 116 118Q100 130 84 118Z', '#4a1d0a') : ''}
${shape('M100 86Q122 96 122 118Q120 140 106 156Q108 138 98 134Q84 132 78 118Q80 96 100 86Z', 'url(#beak)')}${line('M84 116Q102 128 118 116', '#5a2c03', 2.4)}${line('M92 98q-8 8-8 16', '#fff3c4', 2.4)}
${shape('M112 26Q126 -4 156 -8Q150 22 126 38Z', '#f1f5f9')}${shape('M94 24Q96 -6 116 -16Q124 14 108 34Z', '#dc2626')}${line('M118 28L148 0', '#475569', 1.4)}
${line('M62 58Q100 34 138 58', '#6b3a16', 7)}<circle cx="100" cy="46" r="6" fill="#34d399" stroke="#0b0810" stroke-width="2"/>`

// ---- old rune mage, face lost in the hood ------------------------------

const sage = (mood: Mood) => `<defs>${grad('hood', ['#6d3fc4', '#2a1260', '#0d0524'])}${grad('beard', ['#ffffff', '#cbc3e6', '#7b6fa8'])}${grad('gold', ['#fff1b0', '#e0a63a', '#7a4a0c'])}</defs>${aura('au', '#a855f7')}
<circle cx="100" cy="88" r="92" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="16 7 3 7" opacity="0.75"><animateTransform attributeName="transform" type="rotate" from="0 100 88" to="360 100 88" dur="16s" ${loop}/></circle>
${shape('M12 210L30 156Q58 132 100 136Q142 132 170 156L188 210Z', 'url(#hood)')}
${shape('M100 2C52 6 32 52 34 100L24 162L62 140L138 140L176 162L166 100C168 52 148 6 100 2Z', 'url(#hood)')}
${shape('M100 34C70 36 56 62 58 98L66 128L134 128L142 98C144 62 130 36 100 34Z', '#0a0418', '#e0a63a', 3)}
${eyes(mood, '#ffc53d', 86, 20, 0.9)}${both(line('M66 70Q80 66 94 76', '#e9e3fb', 6))}
${shape('M62 104Q56 150 76 176L84 164L88 194L100 176L112 194L116 164L124 176Q144 150 138 104Q120 116 100 106Q80 116 62 104Z', 'url(#beard)')}
${both(shape('M100 108Q82 104 66 120Q84 118 90 122Q96 116 100 116Z', 'url(#beard)'))}${line('M80 134q2 20 8 34M120 134q-2 20-8 34M100 126v36', '#7b6fa8', 2)}
${mood === 'happy' || mood === 'praised' || mood === 'curious' || mood === 'sleepy' ? '<ellipse cx="100" cy="124" rx="9" ry="6" fill="#2a1030"/>' : ''}
${shape('M100 4l14 22-14 24-14-24Z', 'url(#gold)')}<circle cx="100" cy="27" r="6" fill="#38bdf8"/>
${[['#38bdf8', 20, 56], ['#f97316', 180, 56], ['#4ade80', 158, 8]].map(([c, x, y], i) => `<g><circle cx="${x}" cy="${y}" r="13" fill="${c}" opacity="0.35">${animate('r', '10;16;10', 1.8, i * 0.4)}</circle><circle cx="${x}" cy="${y}" r="7" fill="${c}" stroke="#fff" stroke-width="1.6"/></g>`).join('')}`

// ---- stone titan with a molten core ------------------------------------

const golem = (mood: Mood) => {
  const lava = (d: string) => line(d, '#ff7a18', 5, 0.55) + line(d, '#ffe08a', 1.8)
  return `<defs>${grad('rock', ['#a39a92', '#5d534d', '#241d1b'])}${grad('rock2', ['#c4bab0', '#6f645c'])}</defs>${aura('au', '#ea580c')}
${shape('M2 210L12 152L40 134L68 148H132L160 134L188 152L198 210Z', 'url(#rock)')}
${both(shape('M2 170L0 112L18 86L34 104L58 96L70 134L44 160Z', 'url(#rock2)') + shape('M16 90L10 58L32 76L34 102Z', 'url(#rock)') + lava('M16 118L34 130L30 148M44 108L52 128'))}
${shape('M52 62L74 30L104 22L134 34L150 66L144 112L126 146L96 156L70 144L54 108Z', 'url(#rock)')}
${shape('M74 30L104 22L120 40L96 56L72 50Z', 'url(#rock2)')}${shape('M54 108L74 100L82 126L70 144Z', 'url(#rock2)', '#0b0810', 1.6)}${shape('M144 112L124 102L116 130L126 146Z', 'url(#rock2)', '#0b0810', 1.6)}
${shape('M56 68L92 80L100 90L108 80L146 68L140 98L110 102L100 94L90 102L60 98Z', '#140e0c')}${eyes(mood, '#ffb03a', 86, 24)}
${shape(mood === 'happy' || mood === 'praised' ? 'M72 114Q100 150 128 114L116 120L108 116L100 122L92 116L84 120Z' : mood === 'sad' || mood === 'error' ? 'M76 132Q100 108 124 132L112 128L100 132L88 128Z' : mood === 'curious' || mood === 'sleepy' ? 'M88 116L112 116L116 132L100 138L84 132Z' : 'M76 118L92 114L100 120L108 114L124 118L120 128L80 128Z', '#1a0d06')}
${lava('M104 22L100 46L112 62M74 30L84 56L72 66M150 66L132 72M54 108L70 112M96 156L100 140M126 146L134 128')}
<path d="M100 164l18 18-18 22-18-22Z" fill="#ffb03a" stroke="#0b0810" stroke-width="2.4">${animate('opacity', '1;0.55;1', 1.6)}</path>${embers('#ffb03a')}`
}

// ---- storm drake --------------------------------------------------------

const voltling = (mood: Mood) => {
  const bolt = (d: string, begin: number) => `<path d="${d}" fill="none" stroke="#fef08a" stroke-width="3.4" stroke-linejoin="round" opacity="0">${animate('opacity', '0;1;0;0.8;0', 1.7, begin)}</path>`
  return `<defs>${grad('scale', ['#6ea8ff', '#2b3fae', '#131446'])}${grad('belly', ['#d5e4ff', '#7d8fd8'])}${grad('horn', ['#fff6b0', '#f5a623', '#8a4b08'])}</defs>${aura('au', '#4f7bff')}
${shape('M40 210Q44 156 74 140H126Q156 156 160 210Z', 'url(#scale)')}${shape('M78 210Q80 168 100 156Q120 168 122 210Z', 'url(#belly)')}${line('M84 176q16 8 32 0M82 192q18 8 36 0', '#4b5aa8', 2.4)}
${both(shape('M66 62Q28 54 8 8Q40 36 74 34Z', 'url(#horn)') + shape('M58 90Q24 92 4 70Q26 116 62 114Z', 'url(#scale)') + line('M12 76L60 104M20 92L58 110', '#9cc4ff', 2, 0.7) + shape('M76 40Q64 18 72 -4Q84 18 94 30Z', 'url(#horn)'))}
${shape('M100 24C134 24 150 54 148 86L136 108L126 140Q114 160 100 162Q86 160 74 140L64 108L52 86C50 54 66 24 100 24Z', 'url(#scale)')}
${shape('M100 26L112 48L100 70L88 48Z', 'url(#horn)')}${both(shape('M54 78L94 90L90 104L64 100Z', '#0d0e30'))}${eyes(mood, '#fde047', 92, 24)}
${both(line('M54 68Q74 64 96 86', '#0b0a2a', 8) + line('M58 66Q74 62 92 78', '#9cc4ff', 2, 0.8))}
${shape('M78 112Q100 100 122 112L118 138Q100 152 82 138Z', 'url(#belly)')}${both('<ellipse cx="90" cy="116" rx="3.4" ry="4.6" fill="#1b1f55"/>')}
${mood === 'happy' || mood === 'praised' || mood === 'curious' || mood === 'sleepy' ? shape('M82 132Q100 168 118 132Q100 142 82 132Z', '#2a0a3a') + flat('M88 135l4 10 4-8ZM112 135l-4 10-4-8Z', '#ffffff') : line(mood === 'sad' || mood === 'error' ? 'M84 142q16-10 32 0' : 'M84 134q16 10 32 0', '#1b1f55', 3) + flat('M88 136l3 9 5-6ZM112 136l-3 9-5-6Z', '#ffffff')}
${bolt('M24 130L40 142L30 150L50 166', 0)}${bolt('M176 120L158 138L170 144L150 164', 0.6)}${bolt('M100 -8L90 12L104 16L96 30', 1.1)}${embers('#bfe0ff')}`
}

const creature = (head: (mood: Mood) => string): Person => ({ theme: 'moba', lean: 'male', still: true, body: () => '', head: (_s, _a, mood) => `<g transform="translate(2 3) scale(0.48)">${head(mood)}</g>` })

export const ARENA: Record<string, Person> = {
  duelist: creature(duelist),
  rime: creature(rime),
  falconer: creature(falconer),
  sage: creature(sage),
  golem: creature(golem),
  voltling: creature(voltling),
}
