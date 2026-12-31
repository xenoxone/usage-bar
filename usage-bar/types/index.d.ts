export type Limit = { percent: number; resetsAt?: string }
export type Snap = {
  ctxPercent: number | null
  ctxTokens: number | null
  ctxWindow: number
  five: Limit | null
  week: Limit | null
}
export type Mood = 'idle' | 'typing' | 'working' | 'happy' | 'curious' | 'error' | 'praised' | 'sad' | 'sleepy'

export type Look = { font: string; theme: string; fx: string; gender: string; view: string; age: string; art: string }

declare module 'claude-code' {
  interface PluginState {
    'usage-bar': { snap: Snap | null; mood: Mood; isHidden: boolean; skin: string; look: Look }
  }
}
