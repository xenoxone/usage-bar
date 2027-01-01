import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Mood, Snap } from '../types'
import { ALIASES } from './skins'
import { CHIP_KINDS, clock, modelName, span } from './chips'
import type { Chip, ChipKind } from './chips'
import { AGES } from './people'
import { DEFAULT_LOOK, EFFECTS, FONTS, season, THEMES, VIEWS, zodiac } from './style'
import { banner, CASTS, DEFAULT_SKIN, SKINS, WIDTH } from './art'
import type { Meter } from './art'

const isHidden = atom({ plugin: 'usage-bar', key: 'isHidden' } as const, false)
const skinAtom = atom({ plugin: 'usage-bar', key: 'skin' } as const, DEFAULT_SKIN as string)
const lookAtom = atom({ plugin: 'usage-bar', key: 'look' } as const, DEFAULT_LOOK)
const infoAtom = atom({ plugin: 'usage-bar', key: 'info' } as const, { isOn: true, hidden: [] as string[] })
// bumped when the cache goes cold, so the band is drawn again
const beat = atom({ plugin: 'usage-bar', key: 'beat' } as const, 0)
let coolsAt = 0

// words for the chips besides their own names
const CHIP_WORDS: Record<string, ChipKind> = { chiphi: 'cost', thoigian: 'time', luot: 'turns' }

// The figures under the meters, leaving out what is switched off or not known yet.
async function figures($: EngineInterface, hidden: string[]): Promise<Chip[]> {
  const now = await $.clock.now()
  const usage = await $.session.usage()
  const cache = usage.promptCache
  const until = cache?.expiresAt
  const isWarm = !!cache?.isWarm && (until === undefined || until > now)
  if (isWarm && until !== undefined && until !== coolsAt) {
    coolsAt = until
    $.clock.after(until - now + 500, () => void update($, beat, n => n + 1).catch(() => {}))
  }
  const value: Record<ChipKind, Chip | null> = {
    model: { kind: 'model', value: modelName(await $.session.model()) },
    cache: cache ? { kind: 'cache', value: isWarm && until !== undefined ? clock(until) : '', state: isWarm ? 'warm' : 'cold' } : null,
    cost: usage.cost ? { kind: 'cost', value: `$${usage.cost.usd.toFixed(2)}` } : null,
    time: { kind: 'time', value: span(now - usage.startedAt) },
    turns: { kind: 'turns', value: String(await $.session.turns()) },
  }
  return CHIP_KINDS.filter(k => !hidden.includes(k)).flatMap(k => value[k] ?? [])
}

const snap = atom({ plugin: 'usage-bar', key: 'snap' } as const, null)

const moodAtom = atom({ plugin: 'usage-bar', key: 'mood' } as const, 'idle' as Mood)

// the settings a command changes besides the mascot: word typed -> field and its choices
const OPTIONS: Record<string, { field: 'font' | 'theme' | 'fx' | 'gender' | 'view' | 'age' | 'art'; choices: readonly string[] }> = {
  font: { field: 'font', choices: Object.keys(FONTS) },
  color: { field: 'theme', choices: Object.keys(THEMES) },
  fx: { field: 'fx', choices: EFFECTS },
  gender: { field: 'gender', choices: ['male', 'female', 'neutral'] },
  view: { field: 'view', choices: Object.keys(VIEWS) },
  age: { field: 'age', choices: AGES },
  art: { field: 'art', choices: ['color', 'ink'] },
}

// Vietnamese words for some choices, with or without accents ("nửa thân" is read by its first word)
const VIETNAMESE: Record<string, Record<string, string>> = {
  gender: { nam: 'male', nu: 'female', 'nữ': 'female', trai: 'male', gai: 'female', 'gái': 'female' },
  age: { tre: 'child', 'trẻ': 'child', thieunien: 'teen', 'thiếu': 'teen', truongthanh: 'adult', 'trưởng': 'adult', trungnien: 'middle', 'trung': 'middle', laonien: 'elder', 'lão': 'elder', gia: 'elder', 'già': 'elder' },
  art: { mau: 'color', 'màu': 'color', dentrang: 'ink', den: 'ink', 'đen': 'ink' },
  view: { gan: 'close', 'gần': 'close', can: 'close', 'cận': 'close', vai: 'bust', nua: 'half', 'nửa': 'half' },
}

const help = () =>
  [
    ...Object.entries(CASTS).map(([theme, names]) => `${theme}: ${theme === 'mecha' ? 'auto, ' : ''}${names.join(', ')}`),
    ...Object.entries(OPTIONS).map(([word, o]) => `${word}: ${o.choices.join(', ')}`),
    'info: on, off, all, model, cache, cost, time, turns (use /usage-bar info <name>)',
    'Use /usage-bar theme <name>, /usage-bar <mascot>, /usage-bar age <name>, /usage-bar font|color|fx|gender|view <name>, /usage-bar reset, or /usage-bar to hide and show.',
  ].join('\n')

// every change of mood bumps this, so an older timer does not undo a newer mood
let seq = 0
let isRunning = false
let isReacting = false // praise and scolding stay up before work takes over

const YAWN_AFTER_MS = 45_000

async function feel($: EngineInterface, mood: Mood, backToIdleMs?: number) {
  if (isReacting && mood === 'working') return
  isReacting = false
  const mine = ++seq
  if ((await read($, moodAtom)) !== mood) await update($, moodAtom, () => mood)
  const later = (ms: number, next: Mood) =>
    $.clock.after(ms, () => {
      if (mine === seq) void feel($, next).catch(() => {})
    })
  if (backToIdleMs) later(backToIdleMs, 'idle')
  else if (mood === 'idle') later(YAWN_AFTER_MS, 'sleepy')
}

async function react($: EngineInterface, mood: 'praised' | 'sad') {
  await feel($, mood)
  isReacting = true
  const mine = seq
  $.clock.after(5000, () => {
    if (mine !== seq) return
    isReacting = false
    void feel($, isRunning ? 'working' : 'idle').catch(() => {})
  })
}

// How a prompt sounds to the mascot. Complaints are checked first ("not good" is one).
const SCOLD = /(?<!\p{L})(sai rồi|sai bét|tệ|dở quá|xấu|chán|ngu|lộn xộn|rối quá|khó nhìn|không được|chưa được|chẳng giống|không giống|không đẹp|chưa đẹp|wrong|bad|terrible|ugly|useless|awful|not good|not working)(?!\p{L})/iu
const PRAISE = /(?<!\p{L})(cảm ơn|cám ơn|tốt lắm|đẹp|tuyệt|giỏi|hay quá|xuất sắc|đỉnh|ưng|thanks|thank you|great|awesome|perfect|nice|good job|well done|love it)(?!\p{L})/iu

const GREEN = '#4ade80'
const YELLOW = '#facc15'
const ORANGE = '#fb923c'
const RED = '#f87171'
const CYAN = '#22d3ee'
const PURPLE = '#c084fc'

// the Compact button's own picture: small and rounded, which a Box cannot be
const pill = (color: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="14" viewBox="0 0 56 14"><rect width="56" height="14" rx="4" fill="${color}"/><text x="28" y="10.5" text-anchor="middle" font-family="'Segoe UI Variable Text', 'Segoe UI', sans-serif" font-size="10.5" fill="#0f172a">Compact</text></svg>`

// color by how full (used) a meter is
const heat = (used: number) => (used >= 90 ? RED : used >= 75 ? ORANGE : used >= 50 ? YELLOW : GREEN)

const fmtK = (n: number | null) =>
  n === null ? '?' : n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` : `${Math.round(n / 1000)}k`

const fmtReset = (iso?: string) => {
  if (!iso) return ''
  const d = new Date(iso)
  if (isNaN(d.getTime())) return ''
  const ms = Math.max(0, d.getTime() - Date.now())
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()]
  const time = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  const h = Math.floor(ms / 3_600_000)
  const left = h >= 24 ? `${Math.floor(h / 24)}d ${h % 24}h` : `${h}h ${Math.floor((ms % 3_600_000) / 60_000)}m`
  return `${day} ${time} · ${left}`
}

const toSnap = (e: {
  context: { tokens?: number; window: number; percent?: number }
  rateLimits: { kind: string; percentUsed: number; resetsAt?: string }[]
}): Snap => {
  const f = e.rateLimits.find(r => r.kind === 'five_hour')
  const w = e.rateLimits.find(r => r.kind === 'seven_day')
  return {
    ctxPercent: e.context.percent ?? null,
    ctxTokens: e.context.tokens ?? null,
    ctxWindow: e.context.window,
    five: f ? { percent: f.percentUsed, resetsAt: f.resetsAt } : null,
    week: w ? { percent: w.percentUsed, resetsAt: w.resetsAt } : null,
  }
}

export const register: Register = (on) => {
  on('command.run', { command: 'usage-bar' }, async ($, e) => {
    const typed = e.args.trim().toLowerCase()
    const word = Object.hasOwn(ALIASES, typed) ? ALIASES[typed]! : typed
    const [first = '', typedSecond = ''] = typed.split(/\s+/)
    const spoken = typedSecond.normalize('NFC')
    const second = VIETNAMESE[first]?.[spoken] ?? typedSecond
    const show = async () => {
      await update($, isHidden, () => false)
      await $.store.set('isHidden', false)
    }
    if (typed === 'reset') {
      await update($, lookAtom, () => DEFAULT_LOOK)
      await update($, skinAtom, () => DEFAULT_SKIN)
      await update($, infoAtom, () => ({ isOn: true, hidden: [] }))
      await $.store.set('info', { isOn: true, hidden: [] })
      await $.store.set('look', DEFAULT_LOOK)
      await $.store.set('skin', DEFAULT_SKIN)
      await show()
      return { text: 'Usage bar reset' }
    }
    if (first === 'info' || first === 'thongtin') {
      const before = await read($, infoAtom)
      const kind = CHIP_WORDS[typedSecond] ?? CHIP_KINDS.find(k => k === typedSecond)
      let after = before
      if (typedSecond === '') after = { ...before, isOn: !before.isOn }
      else if (typedSecond === 'on' || typedSecond === 'off') after = { ...before, isOn: typedSecond === 'on' }
      else if (typedSecond === 'all') after = { isOn: true, hidden: [] }
      else if (kind) after = { isOn: true, hidden: before.hidden.includes(kind) ? before.hidden.filter(k => k !== kind) : [...before.hidden, kind] }
      else return { text: `info: on, off, all, ${CHIP_KINDS.join(', ')}` }
      await update($, infoAtom, () => after)
      await $.store.set('info', after)
      await show()
      const shown = CHIP_KINDS.filter(k => !after.hidden.includes(k))
      return { text: after.isOn ? `Info row: ${shown.join(', ') || 'nothing picked'}` : 'Info row off. /usage-bar info shows it again' }
    }
    if (first === 'theme' || first === 'chude') {
      const theme = typedSecond === 'retro' ? 'retrogame' : typedSecond
      if (!Object.hasOwn(CASTS, theme)) return { text: `theme: ${Object.keys(CASTS).join(', ')}` }
      const picked = theme === 'mecha' ? DEFAULT_SKIN : CASTS[theme]![0]!
      await update($, skinAtom, () => picked)
      await $.store.set('skin', picked)
      await show()
      return { text: `theme: ${theme} (${CASTS[theme]!.join(', ')})` }
    }
    if (Object.hasOwn(OPTIONS, first)) {
      const { field, choices } = OPTIONS[first]!
      if (!choices.includes(second)) return { text: `${first}: ${choices.join(', ')}` }
      const look = { ...(await read($, lookAtom)), [field]: second }
      await update($, lookAtom, () => look)
      await $.store.set('look', look)
      await show()
      return { text: `${first}: ${second}` }
    }
    if (word === '') {
      const hidden = !(await read($, isHidden))
      await update($, isHidden, () => hidden)
      await $.store.set('isHidden', hidden)
      return { text: hidden ? 'Usage bar hidden. /usage-bar shows it again' : 'Usage bar on' }
    }
    if (word !== 'auto' && !Object.hasOwn(SKINS, word)) return { text: help() }
    await update($, skinAtom, () => word)
    await update($, isHidden, () => false)
    await $.store.set('skin', word)
    await $.store.set('isHidden', false)
    return { text: `Mascot: ${word}` }
  })

  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'usage-bar', description: 'Show or hide the usage bar, or change its mascot, font, color and effect', argumentHint: '[theme|mascot|info|age|gender|view|art|font|color|fx|list|reset]' }).catch(() => {})
    const hidden = (await $.store.get('isHidden').catch(() => undefined)) === true
    await update($, isHidden, () => hidden)
    const look = await $.store.get('look').catch(() => undefined)
    if (typeof look === 'object' && look !== null) await update($, lookAtom, () => ({ ...DEFAULT_LOOK, ...look }))
    const info = await $.store.get('info').catch(() => undefined)
    if (typeof info === 'object' && info !== null) {
      const kept = info as { isOn?: boolean; hidden?: string[] }
      await update($, infoAtom, () => ({ isOn: kept.isOn !== false, hidden: kept.hidden ?? [] }))
    }
    const saved = await $.store.get('skin').catch(() => undefined)
    if (typeof saved === 'string' && (saved === 'auto' || Object.hasOwn(SKINS, saved))) await update($, skinAtom, () => saved)
    try {
      const u = await $.session.usage()
      await update($, snap, () => toSnap(u))
    } catch {}
    await feel($, 'idle')
    return next(e)
  })

  on('session.measure', async ($, e, next) => {
    await update($, snap, () => toSnap(e))
    return next(e)
  })

  on('prompt.edit', async ($, e, next) => {
    void feel($, 'typing', 3000).catch(() => {})
    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    const text = e.text.normalize('NFC')
    if (SCOLD.test(text)) await react($, 'sad')
    else if (PRAISE.test(text)) await react($, 'praised')
    else {
      isReacting = false
      await feel($, 'working')
    }
    return next(e)
  })

  on('turn.start', async ($, e, next) => {
    isRunning = true
    await feel($, 'working')
    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    const isAsking = e.tool === 'AskUserQuestion'
    await feel($, isAsking ? 'curious' : 'working')
    const result = await next(e)
    if (isAsking) await feel($, 'working')
    return result
  })

  on('turn.complete', async ($, e, next) => {
    const result = await next(e)
    if (!e.agentId) {
      isRunning = false
      isReacting = false
      if (e.reason === 'aborted') await feel($, 'idle')
      else if (e.reason !== 'answer') await feel($, 'error', 15000)
      else if (/\?[\s*_)"']*$/.test(e.answer)) await feel($, 'curious')
      else await feel($, 'happy', 12000)
    }
    return result
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey || (await read($, isHidden))) return next(e)
    const s = await read($, snap)
    const mood = await read($, moodAtom)
    const chosen = await read($, skinAtom)
    const picked = await read($, lookAtom)
    const today = new Date(await $.clock.now())
    const look = picked.fx === 'auto' ? { ...picked, fx: season(today) } : picked
    const skin = chosen === 'auto' ? zodiac(today) : chosen
    if (!s) return next(e)
    const { Box, Text, Button } = $.ui.resolve(e)

    const used = s.ctxPercent ?? 0
    const meters: Meter[] = [
      { label: 'Context', icon: 'chip', color: heat(used), percent: s.ctxPercent, detail: `${fmtK(s.ctxTokens)}/${fmtK(s.ctxWindow)}` },
      { label: '5-hour limit', icon: 'clock', color: s.five ? heat(s.five.percent) : CYAN, percent: s.five?.percent ?? null, detail: fmtReset(s.five?.resetsAt) && `Reset ${fmtReset(s.five?.resetsAt)}` },
      { label: 'Weekly limit', icon: 'calendar', color: s.week ? heat(s.week.percent) : PURPLE, percent: s.week?.percent ?? null, detail: fmtReset(s.week?.resetsAt) && `Reset ${fmtReset(s.week?.resetsAt)}` },
    ]
    const info = await read($, infoAtom)
    await read($, beat)
    const chips = info.isOn ? await figures($, info.hidden).catch(() => []) : []
    const art = e.surface === 'terminal' ? null : $.ui.resolve(e as typeof e & { surface: 'desktop' })

    const said = meters.map(m => `${m.label} ${m.percent ?? '--'}%`).join(', ')
    // where the button sits, as shares of the drawing, so that it follows the band at any width:
    // the right end of the Context card's second line
    const below = chips.length ? '26%' : '15%'

    return (
      <Box flexDirection="row">
        <Box flexShrink={1} minWidth={0}>
          {art ? <art.Svg source={banner(mood, meters, skin, look, chips)} alt={said} width={WIDTH} /> : <Text>{said}</Text>}
          {used >= 70 ? (
            // a drawing cannot be clicked, so the button is a real one laid over it
            <Box position="absolute" top={0} bottom={0} left={0} right={0} flexDirection="column" justifyContent="flex-end">
              {/* half of 95%: the right end of the Context card, where its percent ends */}
              <Box width="95%">
                <Box flexDirection="row" justifyContent="flex-end" width="50%">
                  <Button key="compact" plain label="Compact" onPress={() => { void $.session.compact() }}>
                    {art ? <art.Svg source={pill(heat(used))} alt="Compact" width={56} height={14} /> : <Text>Compact</Text>}
                  </Button>
                </Box>
              </Box>
              <Box height={below} />
            </Box>
          ) : null}
        </Box>
      </Box>
    )
  })
}
