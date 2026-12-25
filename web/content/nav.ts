export const nav = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/work', label: 'Work' },
  { href: '/contact', label: 'Contact' },
] as const

export const more = [
  { href: '/lab', label: 'Lab', note: 'Small working pieces of my projects. Break them if you like.' },
  { href: '/dsa', label: 'Problem solving', note: 'Contest history, topics, and algorithms you can step through.' },
  { href: '/books', label: 'Books', note: 'A reading list, matched to the things I build.' },
  { href: '/resume', label: 'Résumé', note: 'One page. Read it here or take the PDF.' },
] as const
