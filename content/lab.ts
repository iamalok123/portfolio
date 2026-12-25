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
  { id: 'score', kind: 'scoring', title: 'A score with its reasons', text: 'Change what is known about a hospital and see where the points go.', project: 'careiq', post: 'never-let-the-model-do-the-money-math' },
  { id: 'lens', kind: 'lens', title: 'A lens that finds the colour', text: 'The wheel is drawn in code and printed in dots. The glass is one small shader. Drag it, or press to magnify.' },
]
