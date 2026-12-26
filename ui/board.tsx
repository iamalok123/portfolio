import { Crown } from 'lucide-react'
import type { QueenStep } from '@/lib/steps'

export const sayQueens = (s: QueenStep) => ({ place: `Row ${s.row + 1}: column ${s.col + 1} is safe. Place a queen.`, clash: `Row ${s.row + 1}: column ${s.col + 1} is attacked. Try the next one.`, back: `Dead end below. Take the queen off row ${s.row + 1}.`, done: 'Every row has a queen. Solved.' })[s.kind]

export function Board({ n, step }: { n: number; step: QueenStep }) {
  return (
    <div className="grid aspect-square w-full overflow-hidden rounded-[10px] border border-rule" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }} aria-hidden="true">
      {Array.from({ length: n * n }, (_, i) => {
        const r = Math.floor(i / n)
        const c = i % n
        const here = step.row === r && step.col === c
        const queen = step.queens[r] === c
        const tone = here && step.kind === 'clash' ? 'bg-hard/80' : here && step.kind === 'back' ? 'bg-medium/80' : queen ? (step.kind === 'done' ? 'bg-easy' : 'bg-[#ffd166]') : (r + c) % 2 ? 'bg-ink/10' : 'bg-page'
        return <span key={i} className={`grid place-items-center transition-colors duration-150 ${tone}`}>{queen && <Crown className="size-[58%] text-black" fill="currentColor" strokeWidth={1.5} />}</span>
      })}
    </div>
  )
}
