import { stack } from '@/content/stack'
import { ToolIcon } from '@/ui/brand'

/** The whole stack at once, grouped. Nothing moves or hides. */
export const Stack = () => (
  <dl className="stack grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    {stack.map((s) => (
      <div key={s.group} className="panel">
        <dt className="mb-3 text-15 text-soft">{s.group}</dt>
        <dd><ul className="flex flex-wrap gap-2">{s.items.map((n) => <li key={n} className="tool"><ToolIcon name={n} size={18} />{n}</li>)}</ul></dd>
      </div>
    ))}
  </dl>
)
