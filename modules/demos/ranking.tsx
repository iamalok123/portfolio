'use client'
import { useMemo, useState, type CSSProperties } from 'react'
import { combine, keywordScore } from '@/lib/rank'
import { Slider } from '@/ui/glass-controls'
import { useFlip } from '@/lib/flip'
import { Frame } from './frame'

const NOTES = [
  { page: 4, text: 'Memory fades quickly at first, then more slowly. Reviewing just before you would forget makes each memory last longer.' },
  { page: 12, text: 'SM-2 sets the next review from an ease factor. A correct answer multiplies the gap; a wrong one resets it to one day.' },
  { page: 19, text: 'Reading a page twice feels productive, but recalling it without looking builds far stronger memory.' },
  { page: 27, text: 'A good flashcard asks one question. Cards with several facts are hard to schedule for review.' },
]
// Meaning scores are examples. A real embedding needs a server; the word scores are computed here.
const QUESTIONS = [
  { q: 'How does SM-2 schedule reviews?', meaning: [0.74, 0.71, 0.58, 0.72] },
  { q: 'Why do I forget what I read?', meaning: [0.81, 0.52, 0.77, 0.44] },
  { q: 'ease factor', meaning: [0.55, 0.57, 0.49, 0.56] },
]

export function RankingDemo({ pop }: { pop: string }) {
  const [asked, setAsked] = useState(0)
  const [weight, setWeight] = useState(0.65)
  const question = QUESTIONS[asked] ?? QUESTIONS[0]!
  const ranked = useMemo(() => NOTES.map((n, i) => {
    const meaning = question.meaning[i] ?? 0
    const words = keywordScore(question.q, n.text)
    return { ...n, meaning, words, score: combine(meaning, words, weight) }
  }).sort((a, b) => b.score - a.score), [question, weight])

  const list = useFlip<HTMLOListElement>(ranked.map((r) => r.page).join())

  return (
    <Frame label="Demo: ranking notes by meaning and by words">
      <fieldset className="min-w-0">
        <legend className="text-15 font-medium">Pick a question</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {QUESTIONS.map((x, i) => (
            <label key={x.q} className="btn btn-line cursor-pointer !font-normal !shrink min-w-0 !whitespace-normal has-checked:bg-ink has-checked:text-page has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink">
              <input type="radio" name="question" className="sr-only" checked={i === asked} onChange={() => setAsked(i)} />{x.q}
            </label>
          ))}
        </div>
      </fieldset>
      <p className="nums mt-6 flex justify-between text-15 font-medium"><span>Words {Math.round((1 - weight) * 100)}%</span><span>Meaning {Math.round(weight * 100)}%</span></p>
      <Slider label="Balance between words and meaning" max={1} step={0.05} value={weight} onChange={setWeight} text={`${Math.round(weight * 100)}% meaning`} className="mt-2 w-full" />
      <ol ref={list} className="mt-5" style={{ '--pop': pop } as CSSProperties}>
        {ranked.map((r, i) => (
          <li key={r.page} data-row={r.page} className="grid grid-cols-[1fr_auto] gap-x-5 border-t border-rule py-3.5 text-15">
            <p className={i ? 'text-soft' : ''}>{r.text}</p>
            <p className="nums text-right"><span className="font-semibold">{r.score.toFixed(2)}</span><span className="block text-13 text-soft">page {r.page}</span></p>
            <span aria-hidden="true" className="col-span-2 mt-2.5 flex h-1.5 overflow-hidden rounded-full bg-wash">
              <span className="bg-ink transition-[width] duration-300 ease-out" style={{ width: `${r.meaning * weight * 100}%` }} />
              <span className="bg-[var(--pop)] transition-[width] duration-300 ease-out" style={{ width: `${r.words * (1 - weight) * 100}%` }} />
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-13 text-soft">Black is meaning, blue is words. Word scores run StudyFlow’s own formula in your browser. Meaning scores are example values.</p>
    </Frame>
  )
}
