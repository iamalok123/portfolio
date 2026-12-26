import { Code, Laptop, SquareTerminal } from 'lucide-react'
import type { Metadata } from 'next'
import { desk, editor, settings, terminal, type Tool } from '@/content/uses'
import { Keys } from '@/modules/live/keys'
import { Tabs } from '@/modules/uses'
import { PauseButton } from '@/ui/pause-button'
import { Prose } from '@/ui/prose'
import { PageHead } from '@/ui/section'

const about = 'The laptop, phone, editor and terminal behind everything here.'
export const metadata: Metadata = { title: 'Uses', description: about, alternates: { canonical: '/uses' } }

const List = ({ items }: { items: Tool[] }) => (
  <ul className="border-b border-rule">{items.map((t) => <li key={t.name} className="grid gap-x-6 border-t border-rule py-4 sm:grid-cols-[15rem_1fr]"><span className="font-semibold">{t.name}</span><span className="text-soft">{t.text}</span></li>)}</ul>
)

export default function Uses() {
  return (
    <div className="column">
      <PageHead title="Uses">{about}</PageHead>
      <Tabs tabs={[
        { id: 'desk', label: 'Desk', icon: <Laptop size={15} aria-hidden="true" />, body: <List items={desk} /> },
        { id: 'editor', label: 'Editor', icon: <Code size={15} aria-hidden="true" />, body: <><List items={editor} /><h2 className="display mt-10 mb-2 text-28">My settings</h2><p className="text-soft">Paste these into your own settings.json.</p><Prose>{`\`\`\`json\n${settings}\n\`\`\``}</Prose></> },
        { id: 'terminal', label: 'Terminal', icon: <SquareTerminal size={15} aria-hidden="true" />, body: <List items={terminal} /> },
      ]} />
      <section className="mt-16 grid items-center gap-7 sm:grid-cols-[1fr_340px]">
        <div><h2 className="display text-28">Hands on the keyboard</h2><p className="mt-2 text-soft">Everything on this site is one shortcut away. Press a few keys and the ones here light up. Nothing you type is kept.</p><div className="mt-4"><PauseButton /></div></div>
        <Keys />
      </section>
    </div>
  )
}
