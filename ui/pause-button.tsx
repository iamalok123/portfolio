'use client'
import { Pause, Play } from 'lucide-react'
import { togglePaused, useCalm, usePaused } from '@/lib/motion'

/** Stops everything on the page that plays by itself. Not needed, so not shown, when motion is already off. */
export function PauseButton() {
  const paused = usePaused()
  const calm = useCalm()
  if (calm) return null
  return <button type="button" onClick={togglePaused} aria-label={paused ? 'Play all' : 'Pause all'} title={paused ? 'Play all' : 'Pause all'} className="chip !min-h-11 !px-3">{paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}</button>
}
