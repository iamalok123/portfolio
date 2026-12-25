// One of these greets each visit, all four-footed. Files are in public/pets, credits in public/pets/credits.txt.
// To add one: put idle.gif, move.gif and (optional) rest.gif in public/pets/<id>, facing right, then add a line here.
export type Gif = {
  /** How much to shrink the artwork, and the size of the animal on screen in pixels. */
  scale: number; w: number; h: number
  /** The middle of the animal in the original idle, move and rest pictures, from the left. */
  middle: readonly [number, number, number]
  /** Has its own lying-down picture. */
  rest?: true
}
export type PetInfo = { id: string; name: string; /** Pixels a second. */ speed: number; gif?: Gif }

export const pets: readonly PetInfo[] = [
  { id: 'biscuit', name: 'Biscuit', speed: 190 },
  { id: 'cat', name: 'Cat', speed: 200 },
  { id: 'akita', name: 'Akita', speed: 200, gif: { scale: 1 / 3, w: 40, h: 32, middle: [90, 87, 87], rest: true } },
  { id: 'brown-dog', name: 'Brown dog', speed: 200, gif: { scale: 0.4, w: 38, h: 28, middle: [52, 75, 67], rest: true } },
  { id: 'white-dog', name: 'White dog', speed: 200, gif: { scale: 0.4, w: 38, h: 28, middle: [52, 75, 67], rest: true } },
  { id: 'black-dog', name: 'Black dog', speed: 200, gif: { scale: 0.4, w: 38, h: 28, middle: [52, 75, 67], rest: true } },
  { id: 'fire-dog', name: 'Fire dog', speed: 220, gif: { scale: 0.4, w: 47, h: 38, middle: [60, 67, 73], rest: true } },
  { id: 'red-fox', name: 'Red fox', speed: 210, gif: { scale: 0.5, w: 44, h: 30, middle: [46, 46, 46], rest: true } },
  { id: 'white-fox', name: 'White fox', speed: 210, gif: { scale: 0.5, w: 43, h: 30, middle: [43, 43, 50], rest: true } },
  { id: 'panda', name: 'Panda', speed: 150, gif: { scale: 0.46, w: 33, h: 44, middle: [48, 47, 48], rest: true } },
  { id: 'raccoon', name: 'Raccoon', speed: 180, gif: { scale: 1 / 12, w: 40, h: 24, middle: [372, 369, 396], rest: true } },
]

/** A random pet, never the one from last time. `roll` is 0 to 1, like Math.random. */
export function pickPet(last: string | null, roll: number): PetInfo {
  const others = pets.filter((p) => p.id !== last)
  return others[Math.min(others.length - 1, Math.floor(roll * others.length))]!
}
