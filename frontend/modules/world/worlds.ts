// The four things that can rise at the bottom of the page. Their maps are drawn by scripts/worlds.py.
export const worlds = [
  /** `tilt` leans the top away, in degrees. `start` is the longitude facing you first: India, for Earth. */
  { id: 'earth', tilt: 43, start: 85.8 },
  { id: 'moon', tilt: 38, start: 0 },
  { id: 'mars', tilt: 60, start: -75 },
  { id: 'konark', tilt: 0, start: 0 },
] as const
export type World = (typeof worlds)[number]

/** A random one, never the one from last time. `roll` is 0 to 1, like Math.random. */
export function pickWorld(last: string | null, roll: number): World {
  const others = worlds.filter((w) => w.id !== last)
  return others[Math.min(others.length - 1, Math.floor(roll * others.length))]!
}

/** Colours from dark to light. Earth’s go in pairs: sea, land, then snow and cloud. */
export const colours: Record<World['id'], { dark: string[]; light: string[] }> = {
  earth: {
    dark: ['#164a8c', '#2673c9', '#5a9fd4', '#a9dcfb', '#b8d9f5', '#ffffff'],
    light: ['#164a8c', '#2673c9', '#5a9fd4', '#5fb2ea', '#c4e0f6', '#e6f3fd'],
  },
  moon: { dark: ['#2a2a2a', '#6d6d6d', '#b5b5b5', '#f2f2f2'], light: ['#3c3c3c', '#767676', '#a8a8a8', '#dadada'] },
  mars: { dark: ['#3a130a', '#9c3a1c', '#dd6a35', '#ffb27a'], light: ['#5a1f10', '#a8401f', '#dd6a35', '#ffb27a'] },
  konark: {
    dark: ['#180834', '#5c1842', '#d65226', '#ff963c', '#ffde96'],
    light: ['#3a2358', '#6e2850', '#d65226', '#ff963c', '#ffde96'],
  },
}
