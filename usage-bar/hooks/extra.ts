// Skins that only some builds carry; this one has none.
import type { Person } from './people'
import type { Skin } from './skins'

export const EXTRA_SKINS: Record<string, Skin> = {}
export const DEFAULT_SKIN = 'auto'
export const EXTRA_FACES: Record<string, [number, number]> = {}
export const EXTRA_LIVERY: Record<string, [string, string]> = {}
export const EXTRA_PEOPLE: Record<string, Person> = {}
