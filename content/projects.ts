import { projectSchema, type ProjectInput } from '@/lib/projects-schema'

// Everything here was checked against the repositories on 25 December 2026.
// The schema runs at build time: a missing field or bad link stops the deploy.
const gh = (repo: string, file = '') => `https://github.com/iamalok123/${repo}${file ? `/blob/HEAD/${file}` : ''}`
const Z = 'ai-website-builder-nextjs16'
const S = 'studyflow-mern-fullstack'
const P = 'social-ai_mern_fullstack'
const C = 'Care-IQ'
const G = 'custom-gmail-automation-agent'

const input: ProjectInput[] = [
  {
    slug: 'zephyr',
    name: 'Zephyr',
    year: '2026',
    role: 'Design and engineering',
    team: 'Solo',
    line: 'Describe a website, watch it get built.',
    summary: 'An AI website builder. The hard part was what to do when the model stops mid-sentence.',
    pop: '#FF4D1C',
    proof: '26 tests on the stream parser',
    tools: ['Next.js 16', 'TypeScript', 'Gemini', 'Prisma', 'PostgreSQL', 'E2B', 'Inngest', 'Arcjet', 'Better Auth', 'Stripe'],
    links: [
      { label: 'Open Zephyr', href: 'https://zephyre-q590.onrender.com' },
      { label: 'Source', href: gh(Z) },
    ],
    problem: [
      'Zephyr asks a model for a whole React app and gets it back as one very long JSON reply. If that reply is cut short by a token limit or a dropped connection, it ends in the middle of a string and nothing can read it.',
      'By then someone has waited a minute. Showing them “invalid JSON” is not an answer.',
    ],
    broke: {
      title: 'Strict parsing threw away work that was almost finished',
      body: [
        'A reply can contain eleven complete files and half of a twelfth. JSON.parse sees one missing bracket and rejects all twelve.',
        'Models also leave quotes unescaped inside the code they write, so even a complete reply could fail.',
      ],
    },
    steps: [
      { title: 'Check first', body: 'Sign-in, a per-person rate limit and a prompt-injection check all run before any credits are reserved.' },
      { title: 'Stream', body: 'The reply is sent to the browser as it is written, with a heartbeat every 2.5 seconds so mobile networks keep the connection open.' },
      { title: 'Recover', body: 'The parser takes each file as soon as it is complete. If the stream stops, it closes open strings and brackets in reverse order and keeps what is usable.' },
      { title: 'Refuse bad results', body: 'A recovered app is rejected if its main file never returns any interface, or if it imports a file that never arrived. Another model gets a turn, and if none finishes, the credits go back.' },
      { title: 'Check packages', body: 'Models invent package names. Any that Zephyr doesn’t already know is looked up on the npm registry, and removed if it doesn’t exist.' },
      { title: 'Run it', body: 'The files go to an isolated cloud machine that runs a real dev server, and the preview appears beside the chat.' },
    ],
    decisions: [
      { choice: 'Repair the broken reply', instead: 'Ask the model again', why: 'A retry costs another full wait and can fail the same way', cost: 'A large parser to maintain' },
      { choice: 'Run apps on a cloud machine', instead: 'Run them inside the browser', why: 'Generated apps can have a real Express server', cost: 'Slow first start, and a cap on machines, so an hourly job clears old ones' },
      { choice: 'Reserve credits first, return them on failure', instead: 'Charge when it finishes', why: 'Two tabs can’t spend the same credits', cost: 'A scheduled job has to find runs whose server died' },
    ],
    evidence: [
      { text: '26 parser tests, including truncated and badly quoted replies', href: gh(Z, 'tests/ai/ai-parser.test.ts') },
      { text: 'The parser itself', href: gh(Z, 'lib/ai-json-parser.ts') },
      { text: 'Credit reservations, written so a run is never charged or refunded twice', href: gh(Z, 'lib/credits/reservations.ts') },
    ],
    next: [
      'The parser is one file of about 2,100 lines. Finding files, repairing them and judging them are three jobs, and should be three modules.',
      'The package check remembers answers in memory, so every server starts cold. That cache should be shared.',
    ],
    demo: 'parser',
  },
  {
    slug: 'studyflow',
    name: 'StudyFlow',
    year: '2026',
    role: 'Design and engineering',
    team: 'Solo',
    line: 'Ask your PDFs questions. Get answers that point to the page.',
    summary: 'A study tool that searches your notes two ways at once, by meaning and by exact words.',
    pop: '#2F5BFF',
    proof: 'Vector and keyword search, both tested',
    tools: ['React', 'Express', 'TypeScript', 'MongoDB Atlas', 'Gemini', 'Cloudinary'],
    links: [
      { label: 'Open StudyFlow', href: 'https://studyflow-ai-alpha.vercel.app' },
      { label: 'Source', href: gh(S) },
    ],
    problem: [
      'Searching by meaning is good at questions like “how does memory fade over time?”. It is poor at exact names. Ask about SM-2 and it may return any paragraph about studying.',
      'Searching by keyword has the opposite weakness. Students ask both kinds of question, often in the same sentence.',
    ],
    steps: [
      { title: 'Split', body: 'Each document becomes pieces of about 1,500 characters that overlap by 200, cut at paragraphs and sentences where possible. Every piece remembers its page.' },
      { title: 'Embed', body: 'Gemini turns each piece into 768 numbers that describe its meaning. Rate limits and server errors are retried with growing delays.' },
      { title: 'Search by meaning', body: 'MongoDB Atlas returns at least 30 of the closest pieces.' },
      { title: 'Score by words', body: 'Each one gets a keyword score based on BM25, with a bonus for exact phrases and identifiers such as JWT or SM-2.' },
      { title: 'Combine', body: 'The final score is 65% meaning and 35% words. Anything under 0.30 is dropped, and the best six go to the model with their page numbers.' },
    ],
    decisions: [
      { choice: 'Combine both scores', instead: 'Search by meaning only', why: 'Exact names stop getting lost', cost: 'Two scores to keep on the same scale' },
      { choice: 'Score keywords in the app', instead: 'Run a second search index', why: 'One index to manage, and the maths is easy to test', cost: 'Rare words count no more than common ones' },
      { choice: 'Fall back to searching in memory', instead: 'Show an error', why: 'Questions still work when Atlas search is down', cost: 'It loads every piece, so it only suits small libraries' },
    ],
    evidence: [
      { text: 'Tests for the combined search', href: gh(S, 'backend/test/hybridSearch.test.ts') },
      { text: 'The keyword scoring', href: gh(S, 'backend/utils/bm25.ts') },
      { text: 'How both searches are combined', href: gh(S, 'backend/utils/vectorSearchService.ts') },
    ],
    next: [
      'Keywords only re-order what the meaning search already found. A piece it misses can’t be rescued, so both searches should run separately before they are combined.',
      'The 65/35 split is a judgement. It needs a set of real questions with known answers to test against.',
    ],
    demo: 'ranking',
  },
  {
    slug: 'social-ai',
    name: 'Social AI',
    year: '2026',
    role: 'Design and engineering',
    team: 'Solo',
    line: 'Write once, publish to five networks.',
    summary: 'A post scheduler that recovers when one of the networks says no.',
    pop: '#E0218A',
    proof: 'Retries after 2, 4 and 8 minutes',
    tools: ['React', 'Express 5', 'TypeScript', 'MongoDB', 'Gemini', 'Cloudflare Workers AI', 'Cloudinary'],
    links: [
      { label: 'Open Social AI', href: 'https://social-ai-v69.vercel.app' },
      { label: 'Source', href: gh(P) },
    ],
    problem: [
      'A scheduled post goes out when nobody is watching. X might accept it while Instagram times out and LinkedIn says the login has expired.',
      'Those are three different problems. Retrying all of them the same way either posts twice or never recovers.',
    ],
    broke: {
      title: 'A restart could leave a post stuck',
      body: [
        'A post is marked “publishing” while it goes out. If the server restarts at that moment, nothing ever changes it back.',
        'The scheduler now looks for posts that have been publishing for more than 15 minutes and puts them back in the queue.',
      ],
    },
    steps: [
      { title: 'Tick', body: 'Once a minute the scheduler looks for posts that are due. It skips a round if the last one is still running.' },
      { title: 'Claim', body: 'Each post is claimed with a single database update, so two servers can’t both send it.' },
      { title: 'Adapt', body: 'Every network has its own adapter for media limits, options and error messages.' },
      { title: 'Record', body: 'A key is saved before sending, so a second attempt can’t post twice. Results are stored for each network. If only some succeed, the post is marked partly published.' },
      { title: 'Recover', body: 'If nothing went out and time can fix it, the post is tried again after 2, 4 and 8 minutes. If some networks worked, Retry sends only the rest. An expired login disconnects that account and asks for a new sign-in.' },
    ],
    decisions: [
      { choice: 'One adapter per network', instead: 'One publisher full of conditions', why: 'A sixth network is one new file', cost: 'Some repeated code' },
      { choice: 'Treat expired logins separately', instead: 'Retry every failure', why: 'No amount of retrying fixes a login', cost: 'Errors have to be recognised from their wording' },
      { choice: 'A second image provider', instead: 'Fail when the first is down', why: 'Image generation keeps working', cost: 'The two providers draw in different styles' },
    ],
    evidence: [
      { text: 'Tests for the life of a scheduled post', href: gh(P, 'backend/tests/schedulerLifecycle.test.ts') },
      { text: 'The scheduler', href: gh(P, 'backend/services/schedulerService.ts') },
      { text: 'Publishing and retries', href: gh(P, 'backend/services/social/publishing/socialPublishingService.ts') },
    ],
    next: [
      'The scheduler runs inside the API server, so nothing goes out while that server is down. It should run on its own.',
    ],
    demo: 'retry',
  },
  {
    slug: 'careiq',
    name: 'CareIQ',
    year: '2026',
    role: 'Design and engineering',
    team: 'Hackathon',
    line: 'Find the hospital your insurance will actually cover.',
    summary: 'Built for the GE HealthCare Precision Care Challenge. Every score comes with its reasons.',
    pop: '#00A86B',
    proof: 'Every score explains itself',
    tools: ['React', 'Express 5', 'TypeScript', 'Supabase', 'Gemini', 'Zod'],
    links: [
      { label: 'Open CareIQ', href: 'https://care-iq-v1.vercel.app' },
      { label: 'Source', href: gh(C) },
    ],
    problem: [
      'Health policies in India often cap the room you can take. Choose a more expensive room and the insurer may cut its share of the whole bill, not only the room.',
      'Most people learn this at the billing desk. CareIQ tries to show it before admission.',
    ],
    steps: [
      { title: 'Read the policy', body: 'Gemini pulls the limits out of an uploaded policy document.' },
      { title: 'Ask a person', body: 'The extracted limits are shown next to the original wording, and nothing is saved until someone confirms them.' },
      { title: 'Score', body: 'Fixed rules give each hospital up to 100 points: insurance network 40, room 25, cost against remaining cover 15, departments 10, critical care 10.' },
      { title: 'Explain', body: 'Each score lists its reasons, along with what to check by phone before going.' },
    ],
    decisions: [
      { choice: 'Rules for the money', instead: 'Let the model decide', why: 'The same policy always gives the same answer, and it can be checked', cost: 'New policy types need new rules' },
      { choice: 'Unknown network status scores 15 of 40', instead: 'Count it as “no”', why: 'Missing data isn’t the same as bad news, so it also adds a reminder to call', cost: 'An unlisted hospital can rank above a confirmed “no”' },
    ],
    evidence: [
      { text: 'The scoring rules', href: gh(C, 'backend/src/services/matchingEngine.ts') },
      { text: 'Document search with the matching clause', href: gh(C, 'backend/src/services/documentRagEngine.ts') },
    ],
    next: [
      'When a room price is missing, the score assumes ₹6,500 a day. It should say the price is unknown instead.',
      'The hospital data is a sample. Real use needs live network lists from insurers.',
    ],
    demo: 'scoring',
  },
  {
    slug: 'gmail-studio',
    name: 'Gmail Studio',
    year: '2026',
    role: 'Design and engineering',
    team: 'Solo',
    line: 'Personal emails in bulk, from your own Gmail.',
    summary: 'Sends one careful email every six seconds, and never stores your attachments.',
    pop: '#D93025',
    proof: 'Attachments never touch a disk',
    tools: ['Python', 'FastAPI', 'React', 'TypeScript', 'MongoDB', 'Gmail API'],
    links: [
      { label: 'Open Gmail Studio', href: 'https://custom-gmail-automation-agent.vercel.app' },
      { label: 'Source', href: gh(G) },
    ],
    problem: [
      'Mail-merge tools usually send from their own servers, keep a copy of your files, and go fast enough to look like spam.',
      'Job applications and outreach need the opposite: a real address, a human pace, and a résumé that isn’t left on somebody’s server.',
    ],
    steps: [
      { title: 'Import', body: 'Paste a spreadsheet, CSV or JSON. Names and companies fill in the template, and any row can have its own text.' },
      { title: 'Preview', body: 'Every email can be read exactly as it will arrive, after unsafe HTML is removed.' },
      { title: 'Attach', body: 'The PDF is held in memory, checked to be a real PDF, sent, then cleared even if sending fails.' },
      { title: 'Pace', body: 'Emails leave six seconds apart, up to 50 a day.' },
      { title: 'Follow', body: 'Progress streams to the page as it happens. You can cancel the rest, or retry the ones that failed.' },
    ],
    decisions: [
      { choice: 'Send through the user’s Gmail', instead: 'Use a bulk email service', why: 'Replies land in their inbox, and the address is really theirs', cost: 'Gmail’s own daily limits apply' },
      { choice: 'Keep attachments in memory', instead: 'Upload them to storage', why: 'Nothing to leak and nothing to clean up', cost: 'A restart in the middle means attaching again' },
    ],
    evidence: [{ text: 'How it is built, in the README', href: gh(G) }],
    demo: 'queue',
  },
  {
    slug: 'kia-media',
    name: 'KIA Media',
    year: '2025',
    role: 'Design and build',
    team: 'Client work',
    line: 'A one-page site for a music promotion network.',
    summary: 'A freelance build: dark, quick to scan, and never far from a WhatsApp button.',
    pop: '#FFB000',
    proof: 'Freelance client work',
    tools: ['React 19', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    links: [{ label: 'Source', href: gh('kia_media') }],
    problem: ['KIA promotes music and brands through a large network of Instagram pages. Their clients decide quickly, on a phone, and usually start the conversation on WhatsApp.'],
    steps: [
      { title: 'One page', body: 'Services, results and contact sit on a single page, so there is nothing to find.' },
      { title: 'Results early', body: 'Past campaigns come before the list of services.' },
      { title: 'Always reachable', body: 'WhatsApp and email buttons appear throughout, not only at the end.' },
    ],
  },
]

export const projects = input.map((p) => projectSchema.parse(p))
export const getProject = (slug: string) => projects.find((p) => p.slug === slug)

export const smaller = [
  { slug: 'social-ai-next', name: 'Social AI for Next.js', line: 'The scheduler again, on PostgreSQL and durable background jobs.', tools: ['Next.js 16', 'PostgreSQL', 'Inngest', 'Clerk'], code: gh('social-media-scheduler-nextjs16') },
  { slug: 'dev-events', name: 'Dev Events', line: 'Find developer events and book a place.', tools: ['Next.js 16'], code: gh('dev-events-nextjs16'), live: 'https://dev-events-nextjs16-mauve.vercel.app' },
  { slug: 'bytechat', name: 'ByteChat', line: 'Realtime chat that shows who is online.', tools: ['MongoDB', 'Express', 'React', 'Node.js'], code: gh('realtime_chatapp_mern') },
  { slug: 'expense-tracker', name: 'Expense Tracker', line: 'Income, spending, and where it all went.', tools: ['MongoDB', 'Express', 'React', 'Node.js'], code: gh('expence-tracker-fullstack-mern') },
  { slug: 'n-queen', name: 'N-Queen Visualizer', line: 'Watch backtracking place queens, slowly or fast.', tools: ['JavaScript'], code: 'https://github.com/iamalok123/N-Queens-Visualiser-', live: 'https://nqueen.netlify.app' },
]
