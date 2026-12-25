// The words and colour on each project cover. A post keeps its own in its .md file.
// The drawings are in modules/covers/art.tsx.
export type CoverText = { lead: string; name: string; pop: string; accent?: string }
export const covers: Record<string, CoverText> = {
  zephyr: { lead: 'AI website builder', name: 'Zephyr', pop: '#F2461B' },
  studyflow: { lead: 'Ask your PDFs anything', name: 'StudyFlow', pop: '#3D5AFE' },
  'social-ai': { lead: 'Write once, post everywhere', name: 'Social AI', pop: '#D6197E' },
  careiq: { lead: 'Hospitals your insurance covers', name: 'CareIQ', pop: '#0A9A62' },
  'gmail-studio': { lead: 'Personal emails, in bulk', name: 'Gmail Studio', pop: '#D93025' },
  'kia-media': { lead: 'Music promotion network', name: 'KIA Media', pop: '#C77700' },
  'social-ai-next': { lead: 'The scheduler, rebuilt', name: 'Social AI for Next.js', pop: '#7A3FF2' },
  'dev-events': { lead: 'Find your next meetup', name: 'Dev Events', pop: '#0B84D8' },
  bytechat: { lead: 'Talk in real time', name: 'ByteChat', pop: '#0A9A62' },
  'expense-tracker': { lead: 'Where did the money go?', name: 'Expense Tracker', pop: '#D6197E' },
  'n-queen': { lead: 'Watch backtracking think', name: 'N-Queen Visualizer', pop: '#C77700' },
}
