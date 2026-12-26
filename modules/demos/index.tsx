import { ParserDemo } from './parser'
import { QueueDemo } from './queue'
import { QueensDemo } from './queens'
import { RankingDemo } from './ranking'
import { RetryDemo } from './retry'
import { ScoringDemo } from './scoring'
import { StreamDemo } from './stream'
import { WindowDemo } from './window'

const demos = { parser: ParserDemo, ranking: RankingDemo, scoring: ScoringDemo, retry: RetryDemo, window: WindowDemo, queens: QueensDemo, queue: QueueDemo, stream: StreamDemo }
export function Demo({ kind, pop = '#3D5AFE' }: { kind: keyof typeof demos; pop?: string }) {
  const Piece = demos[kind]
  return <Piece pop={pop} />
}
