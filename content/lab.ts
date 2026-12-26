// Everything on /lab and in the home page row. Add an entry here and it shows up in both.
export type LabKind = 'parser' | 'ranking' | 'scoring' | 'retry' | 'window' | 'queens' | 'queue' | 'stream' | 'lens'
export const lab: { id: string; kind: LabKind; title: string; text: string; project?: string; post?: string }[] = [
  { id: 'retry', kind: 'retry', title: 'Break a network', text: 'A post goes out at 2 AM. Decide who fails, then watch the scheduler deal with it.', project: 'social-ai', post: 'nobody-is-watching-at-2-am' },
  { id: 'repair', kind: 'parser', title: 'Cut the model off', text: 'Stop the reply anywhere and see which files can still be saved.', project: 'zephyr', post: 'when-the-model-stops-mid-sentence' },
  { id: 'queens', kind: 'queens', title: 'Watch it change its mind', text: 'Backtracking on N-Queens, one decision at a time.', post: 'one-thousand-problems-later' },
  { id: 'queue', kind: 'queue', title: 'Send fifty, slowly', text: 'Six emails, six seconds apart. Break an address, let the login expire, or run out of today’s limit.', project: 'gmail-studio' },
  { id: 'search', kind: 'ranking', title: 'Two ways to search', text: 'Move the balance between words and meaning, and the best answer changes.', project: 'studyflow', post: 'searching-a-pdf-two-ways' },
  { id: 'window', kind: 'window', title: 'Throw away what can’t win', text: 'Sliding window maximum, step by step, with your own numbers.', post: 'one-thousand-problems-later' },
  { id: 'stream', kind: 'stream', title: 'Watch an app arrive', text: 'Files are saved while the model is still writing, then its packages are checked for made-up ones.', project: 'zephyr', post: 'when-the-model-stops-mid-sentence' },
  { id: 'score', kind: 'scoring', title: 'A score with its reasons', text: 'Change what is known about a hospital and see where the points go.', project: 'careiq' },
  { id: 'lens', kind: 'lens', title: 'A lens that finds the colour', text: 'The wheel is drawn in code and printed in dots. The glass is one small shader. Drag it, or press to magnify.' },
]

/** The small live components in the row at the top of /lab. `seen` is the page that uses it. */
export type PieceKind = 'build' | 'climb' | 'answer' | 'publish' | 'outbox' | 'rank' | 'keys' | 'clock' | 'deck' | 'five-queens' | 'moving-window'
export const pieces: { kind: PieceKind; title: string; text: string; seen?: { href: string; label: string }; home?: boolean }[] = [
  { kind: 'build', title: 'Build', text: 'The model stops early. The app still ships.', seen: { href: '/projects/zephyr', label: 'Zephyr' }, home: true },
  { kind: 'climb', title: 'Climb', text: 'Every contest I entered, dips included. Drag the line.', seen: { href: '/numbers', label: 'Numbers' }, home: true },
  { kind: 'answer', title: 'Answer', text: 'Each claim points to its page. Touch a number.', seen: { href: '/projects/studyflow', label: 'StudyFlow' }, home: true },
  { kind: 'publish', title: 'Publish', text: 'One post, four networks, and one that won’t answer.', seen: { href: '/projects/social-ai', label: 'Social AI' }, home: true },
  { kind: 'outbox', title: 'Outbox', text: 'Six seconds between emails, and time to change your mind.', seen: { href: '/projects/gmail-studio', label: 'Gmail Studio' }, home: true },
  { kind: 'rank', title: 'Rank', text: 'Three hospitals swap places as the facts arrive.', seen: { href: '/projects/careiq', label: 'CareIQ' }, home: true },
  { kind: 'keys', title: 'Keys', text: 'Press a key on your own keyboard and watch.', seen: { href: '/uses', label: 'Uses' }, home: true },
  { kind: 'clock', title: 'Clock', text: 'My sky right now, and the hour where you are.', seen: { href: '/contact', label: 'Contact' } },
  { kind: 'deck', title: 'Deck', text: 'Throw the top card. It goes to the back.' },
  { kind: 'five-queens', title: 'Queens', text: 'Five queens, and a lot of changed minds.', seen: { href: '/dsa', label: 'Problem solving' } },
  { kind: 'moving-window', title: 'Window', text: 'The largest of every three, without looking twice.', seen: { href: '/dsa', label: 'Problem solving' } },
]
/** The component that acts out each project. */
export const pieceFor: Record<string, PieceKind | undefined> = { zephyr: 'build', studyflow: 'answer', 'social-ai': 'publish', 'gmail-studio': 'outbox', careiq: 'rank' }
