import type { PieceKind } from '@/content/lab'
import { Answer } from './answer'
import { Build } from './build'
import { Climb, type Point } from './climb'
import { Clock } from './clock'
import { Deck, type Card } from './deck'
import { Keys } from './keys'
import { Outbox } from './outbox'
import { Publish } from './publish'
import { Queens, Window } from './puzzles'
import { Rank } from './rank'

const plain = { build: Build, publish: Publish, answer: Answer, outbox: Outbox, rank: Rank, keys: Keys, 'five-queens': Queens, 'moving-window': Window }
export type LiveData = { history: Point[]; cards: Card[]; zone: string; place: string }

/** One small component on its stage. */
export function Live({ kind, data }: { kind: PieceKind; data?: LiveData }) {
  const piece = () => {
    if (kind === 'climb') return data && <Climb history={data.history} />
    if (kind === 'deck') return data && <Deck cards={data.cards} />
    if (kind === 'clock') return data && <Clock zone={data.zone} place={data.place} />
    const Piece = plain[kind]
    return <Piece />
  }
  return <div className="stage-tall">{piece()}</div>
}
