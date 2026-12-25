// The first two shelves are Alok's own. The rest is tied to what is on this site; "for" says why each is here.
export type Book = { title: string; by: string; why: string; for?: { label: string; href: string }; href?: string; cover: { bg: string; ink: string; mark: 'waves' | 'rings' | 'grid' | 'tree' | 'bars' | 'dots' | 'slash' | 'sun' } }
export const shelves: { name: string; note: string; books: Book[] }[] = [
  {
    name: 'Read', note: 'Mostly self-help, business and novels.',
    books: [
      { title: 'Reverend Insanity', by: 'Gu Zhen Ren', why: 'A Chinese web novel whose hero is really the villain.', cover: { bg: '#7a1220', ink: '#ffd9a0', mark: 'rings' } },
      { title: 'The Almanack of Naval Ravikant', by: 'Eric Jorgenson', why: 'Naval’s thoughts on wealth and happiness, collected.', cover: { bg: '#f1efe8', ink: '#14304f', mark: 'waves' } },
      { title: 'The 48 Laws of Power', by: 'Robert Greene', why: 'Power, told through people who won and lost it.', cover: { bg: '#d9481c', ink: '#fff', mark: 'grid' } },
    ],
  },
  {
    name: 'Next', note: 'On my list, not read yet.',
    books: [
      { title: 'Psycho-Cybernetics', by: 'Maxwell Maltz', why: 'On how the picture you have of yourself steers what you do.', cover: { bg: '#12324a', ink: '#8fe3ff', mark: 'dots' } },
      { title: 'Fear Not, Be Strong', by: 'Swami Tathagatananda', why: 'Vivekananda’s message of strength and fearlessness.', cover: { bg: '#f08a1d', ink: '#2a1200', mark: 'sun' } },
    ],
  },
  {
    name: 'Papers I have written about', note: 'Read, and explained in my own words.',
    books: [
      { title: 'Attention Is All You Need', by: 'Vaswani and others, 2017', why: 'The paper behind every large language model.', for: { label: 'My notes', href: '/blog/attention-is-all-you-need-explained' }, href: 'https://arxiv.org/abs/1706.03762', cover: { bg: '#5b2fd6', ink: '#fff', mark: 'rings' } },
      { title: 'AI 2027', by: 'Kokotajlo and others, 2025', why: 'A month-by-month story about where this could go.', for: { label: 'My notes', href: '/blog/ai-2027-when-fiction-starts-becoming-reality' }, href: 'https://ai-2027.com', cover: { bg: '#c92a1e', ink: '#fff', mark: 'slash' } },
    ],
  },
  {
    name: 'For building AI products', note: 'Matched to Zephyr and StudyFlow.',
    books: [
      { title: 'Introduction to Information Retrieval', by: 'Manning, Raghavan, Schütze', why: 'Where BM25 is explained properly. Free online.', for: { label: 'StudyFlow', href: '/projects/studyflow' }, href: 'https://nlp.stanford.edu/IR-book/', cover: { bg: '#1746d1', ink: '#fff', mark: 'dots' } },
      { title: 'Crafting Interpreters', by: 'Robert Nystrom', why: 'How to read broken text one character at a time. Free online.', for: { label: 'Zephyr', href: '/projects/zephyr' }, href: 'https://craftinginterpreters.com', cover: { bg: '#f4e9d2', ink: '#2b1d0e', mark: 'tree' } },
      { title: 'AI Engineering', by: 'Chip Huyen', why: 'On testing systems whose output is never the same twice.', cover: { bg: '#0b7a55', ink: '#fff', mark: 'waves' } },
    ],
  },
  {
    name: 'For systems that recover', note: 'Matched to Social AI’s scheduler.',
    books: [
      { title: 'Designing Data-Intensive Applications', by: 'Martin Kleppmann', why: 'Why “exactly once” is harder than it sounds.', for: { label: 'Social AI', href: '/projects/social-ai' }, cover: { bg: '#e8a916', ink: '#1a1200', mark: 'bars' } },
      { title: 'Release It!', by: 'Michael Nygard', why: 'Timeouts, retries, and what happens at 2 AM.', for: { label: 'The 2 AM post', href: '/blog/nobody-is-watching-at-2-am' }, cover: { bg: '#111', ink: '#ff5a36', mark: 'sun' } },
    ],
  },
  {
    name: 'For contests', note: 'Matched to 1,000 problems.',
    books: [
      { title: 'Competitive Programmer’s Handbook', by: 'Antti Laaksonen', why: 'Short, clear, and free online.', for: { label: 'Problem solving', href: '/dsa' }, href: 'https://cses.fi/book/book.pdf', cover: { bg: '#d6197e', ink: '#fff', mark: 'grid' } },
      { title: 'Introduction to Algorithms', by: 'Cormen, Leiserson, Rivest, Stein', why: 'The one to check a proof in.', cover: { bg: '#f7f7f5', ink: '#b3261e', mark: 'tree' } },
    ],
  },
]
