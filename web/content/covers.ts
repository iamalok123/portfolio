// The words and colour on each cover. The drawings are in modules/covers/art.tsx.
export type CoverText = { lead: string; name: string; pop: string; accent?: string }
export const covers: Record<string, CoverText> = {
  // Projects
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
  // Posts
  'when-the-model-stops-mid-sentence': { lead: 'When the model stops', name: 'Mid-Sentence', accent: 'Mid-', pop: '#F2461B' },
  'searching-a-pdf-two-ways': { lead: 'Searching a PDF', name: 'Two Ways at Once', accent: 'Two Ways', pop: '#3D5AFE' },
  'nobody-is-watching-at-2-am': { lead: 'Nobody is watching at', name: '2 AM', pop: '#5B4BE0' },
  'never-let-the-model-do-the-money-math': { lead: 'Never let the model do', name: 'The Money Math', accent: 'Money', pop: '#0A9A62' },
  'one-thousand-problems-later': { lead: 'What stayed with me', name: '1,000 Problems Later', accent: '1,000', pop: '#C77700' },
  'attention-is-all-you-need-explained': { lead: 'The paper that built modern AI', name: 'Attention Is All You Need', accent: 'Attention', pop: '#7A3FF2' },
  'ai-2027-when-fiction-starts-becoming-reality': { lead: 'When fiction becomes reality', name: 'AI 2027', accent: '2027', pop: '#D93025' },
  'leetcode-without-burning-out': { lead: 'LeetCode without', name: 'Burning Out', accent: 'Burning', pop: '#E06C00' },
  'mern-portfolio-like-a-product': { lead: 'A portfolio that feels like', name: 'A Product', accent: 'Product', pop: '#0B84D8' },
  'preparing-for-open-source-programs': { lead: 'Getting ready for', name: 'Open Source Programs', accent: 'Open Source', pop: '#0A9A62' },
  'backend-first-content-architecture': { lead: 'Content needs one owner', name: 'Backend First', accent: 'First', pop: '#3D5AFE' },
  'designing-rag-notes-for-students': { lead: 'Notes students can trust', name: 'Designing RAG', accent: 'RAG', pop: '#D6197E' },
  'what-i-check-before-open-source-contribution': { lead: 'What I check before', name: 'Contributing', pop: '#7A3FF2' },
  'building-realtime-features-without-chaos': { lead: 'Realtime features', name: 'Without the Chaos', accent: 'Chaos', pop: '#0B84D8' },
  'frontend-polish-for-developer-tools': { lead: 'Developer tools deserve', name: 'Frontend Polish', accent: 'Polish', pop: '#D93025' },
}
