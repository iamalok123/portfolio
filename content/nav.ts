import { hasLife, lifeNote } from './life'

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/work', label: 'Work' },
  { href: '/contact', label: 'Contact' },
] as const

type More = { href: '/lab' | '/dsa' | '/numbers' | '/books' | '/uses' | '/life' | '/resume'; label: string; note: string }
export const more: More[] = [
  { href: '/lab', label: 'Lab', note: 'Small working pieces of my projects. Break them if you like.' },
  { href: '/dsa', label: 'Problem solving', note: 'Contest history, topics, and algorithms you can step through.' },
  { href: '/numbers', label: 'Numbers', note: 'What gets read, and how much I build, counted for you.' },
  { href: '/books', label: 'Books', note: 'What I have read, what is next, and books matched to the things I build.' },
  { href: '/uses', label: 'Uses', note: 'My laptop, editor and terminal, with settings to copy.' },
  ...(hasLife ? [{ href: '/life', label: 'Life', note: lifeNote } as const] : []),
  { href: '/resume', label: 'Résumé', note: 'One page. Read it here or take the PDF.' },
]
