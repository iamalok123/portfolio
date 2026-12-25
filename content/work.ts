export type Role = {
  org: string
  title: string
  dates: string
  current?: boolean
  href?: string
  place?: string
  tools?: string[]
  points: string[]
}

export const jobs: Role[] = [
  {
    org: 'RSPL',
    title: 'Software Engineer Intern',
    dates: 'Dec 2026 – Present',
    current: true,
    tools: ['MongoDB', 'Express', 'React', 'Node.js', 'FastAPI', 'Docker', 'Redis', 'Nginx'],
    points: [
      'Worked on an internal OCR tool that reads text out of documents.',
      'Worked on a web crawler that collects government and private tenders, in India and abroad, and filters them by country and Indian state.',
    ],
  },
  {
    org: 'Freelance',
    title: 'Full-stack developer',
    dates: '2025',
    href: '/projects/kia-media',
    tools: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    points: [
      'Designed and built the site for KIA Media, a music and brand promotion network on Instagram.',
      'Put WhatsApp and email within reach on every screen, because that is how their clients get in touch.',
    ],
  },
]

export const hackathons: Role[] = [
  {
    org: 'GE HealthCare Precision Care Challenge',
    title: 'Built CareIQ',
    dates: '2026',
    href: '/projects/careiq',
    points: ['A tool that ranks hospitals by what your insurance will cover, and shows the reason behind every score.'],
  },
  {
    org: 'Smart India Hackathon, college round',
    title: 'First of 50+ teams, team lead',
    dates: '2025',
    points: ['Led six people from the idea through the build to the final pitch.'],
  },
]

export const education = {
  org: 'Gandhi Engineering College, Bhubaneswar',
  title: 'B.Tech, Computer Science and Engineering',
  dates: '2023 – 2027',
  points: ['CGPA 8.9 out of 10.'],
}
