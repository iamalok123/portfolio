// Real words from clients, teammates and readers. The section shows up on the home page as soon as
// there is one here, and stays hidden until then. Ask before adding someone.
//   { text: 'What they said.', name: 'Their name', role: 'Client, KIA Media', href: 'https://link-to-the-original' }
export type Words = { text: string; name: string; role: string; href?: string }
export const words: Words[] = []
