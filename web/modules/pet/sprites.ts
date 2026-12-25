// A small dog, one letter per pixel. k outline, b coat, d ear, w cream, r collar, n nose, p tongue.
export const COLOURS: Record<string, string> = { k: '#3a2413', b: '#f0a63c', d: '#a85a1c', w: '#fff3da', r: '#e5383b', n: '#1a1a1a', p: '#ff7d92' }
export const W = 22
export const H = 16
const head = [
  '............kkkkkk....',
  '...........kbbbbbbk...',
]
const body = [
  ...head,
  '.kk.......kddbbbbbbk..',
  'kbbk......kddbbkbbbkk.',
  'kbbk......kddbbkbwwwnk',
  '.kbbk.....kddbbbwwwwwk',
  '..kbbkkkkkkkkbbwwwkkk.',
  '..kbbbbbbbbbrrrrrk....',
  '..kbbbbbbbbbbbbwwk....',
  '..kbbbbbbbbbbbbwwk....',
  '..kbbbbwwwwwbbbwwk....',
]
const blank = '.'.repeat(W)
export const frames = {
  run1: [...body, '.kbbbkkkkkkkkbbbbk....', 'kbbkk........kkbbk....', 'kwwk...........kwwk...', '.kk.............kk....', blank],
  run2: [blank, ...body, '...kbbkkkkkkkbbkk.....', '....kbbk..kbbk........', '....kwwk..kwwk........', '.....kk....kk.........'],
  stand: [blank, ...body, '..kbbkbbkkkkbbkbbk....', '..kbbkbbk..kbbkbbk....', '..kwwkwwk..kwwkwwk....', '...kk.kk....kk.kk.....'],
  sit: [
    blank, ...head,
    '..........kddbbbbbbk..', '..........kddbbkbbbkk.', '..........kddbbkbwwwnk', '..........kddbbbwwwwwk', '..........kkbbbwwpkkk.', '.........kbbrrrrrk....',
    '........kbbbbbwwwk....', '.......kbbbbbbwwwk....', '......kbbbbbbbwwwk....', '.kk..kbbbbbbbbbwwk....', 'kbbk.kbbbdbbbkbbbk....', '.kbbkkbbbbdbbkbbbk....', '..kkkkwwwwwkkkwwwwk...',
  ],
  wag: [
    blank, ...head,
    '..........kddbbbbbbk..', '..........kddbbkbbbkk.', '..........kddbbkbwwwnk', '..........kddbbbwwwwwk', '..........kkbbbwwpkkk.', '.........kbbrrrrrk....',
    '.kk.....kbbbbbwwwk....', 'kbbk...kbbbbbbwwwk....', '.kbbk.kbbbbbbbwwwk....', '..kbbkbbbbbbbbbwwk....', '...kkkbbbdbbbkbbbk....', '.....kbbbbdbbkbbbk....', '.....kwwwwwkkkwwwwk...',
  ],
  sleep: [
    ...Array<string>(8).fill(blank),
    '.......kkkkkkk........', '.....kkbbbbbbbkkkk....', '....kbbbbbbbbkddbbkk..', '...kbbbbbbbbbkddbbbbk.', '...kbbbbbbbbbkddkkbwnk', '..kbbwwbbbbbbbkkbwwwwk', '...kkkkkkkkkkkkkkkkkk.', blank,
  ],
} satisfies Record<string, string[]>
export type FrameName = keyof typeof frames
