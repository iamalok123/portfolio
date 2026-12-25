import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react'
type Player = { at: number; last: number; playing: boolean; go: (i: number) => void; toggle: () => void }
/** Play, step back, step forward, and a line to drag. */
export const Controls = ({ p, label }: { p: Player; label: string }) => (
  <div className="mt-5 flex items-center gap-1.5">
    <button type="button" onClick={p.toggle} aria-label={p.playing ? 'Pause' : p.at >= p.last ? 'Play again' : 'Play'} className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-page">{p.playing ? <Pause size={16} /> : p.at >= p.last ? <RotateCcw size={16} /> : <Play size={16} />}</button>
    <button type="button" onClick={() => p.go(p.at - 1)} disabled={p.at === 0} aria-label="One step back" className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-wash disabled:opacity-35"><ChevronLeft size={18} /></button>
    <button type="button" onClick={() => p.go(p.at + 1)} disabled={p.at >= p.last} aria-label="One step forward" className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-wash disabled:opacity-35"><ChevronRight size={18} /></button>
    <input type="range" min={0} max={p.last} value={p.at} onChange={(e) => p.go(Number(e.target.value))} aria-label={label} className="range ml-2 w-full min-w-0" />
  </div>
)
