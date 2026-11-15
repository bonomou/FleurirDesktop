import { useEffect, useState, useCallback } from 'react'
import LatexText from '../LatexText'

const ANIMATION = ['left-slide', 'right-slide', 'top-slide', 'bottom-slide', 'fade'] as const
type Animation = (typeof ANIMATION)[number]

const OPPOSITE: Record<Animation, Animation> = {
  'left-slide': 'right-slide',
  'right-slide': 'left-slide',
  'top-slide': 'bottom-slide',
  'bottom-slide': 'top-slide',
  fade: 'fade'
}

function randomAnimation(): Animation {
  return ANIMATION[Math.floor(Math.random() * ANIMATION.length)]
}

/**
 * Screen between two question
 * - "Bon !" (green) if correct "Raté..." (red)
 * - Context of the question (question.history) under only after an error
 * - slide in and slide out, the direction is choosen randomly
 * - good answer : slide-out automatically after autoAdvanceMs
 */
const SLIDE_OUT_MS = 260
// Minimal time before the slide out
const MIN_STAY_MS = 200

function TransitionScreen({
  correct,
  history,
  autoAdvanceMs,
  onNext
}: {
  correct: boolean
  history: string
  autoAdvanceMs?: number
  onNext: () => void
}): React.JSX.Element {
  const [animation] = useState(randomAnimation())
  const [exiting, setExiting] = useState(false)
  // True only after MIN_STAY_MS
  const [ready, setReady] = useState(false)

  // The screen gets at minimum for MIN_STAY_MS
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), MIN_STAY_MS)
    return () => clearTimeout(timer)
  }, [])

  // Runs the slide-out after the auto-advance
  useEffect(() => {
    if (autoAdvanceMs === undefined) return
    const timer = setTimeout(() => setExiting(true), autoAdvanceMs)
    return () => clearTimeout(timer)
  }, [autoAdvanceMs])

  // After the slide-out, go to next question
  useEffect(() => {
    if (!exiting) return
    const timer = setTimeout(onNext, SLIDE_OUT_MS)
    return () => clearTimeout(timer)
  }, [exiting, onNext])

  const triggerExit = useCallback(() => {
    if (ready && !exiting) setExiting(true)
  }, [ready, exiting])

  // On keyboard (except Escape) -> go to next question
  useEffect(() => {
    if (correct) return
    const handler = (e: KeyboardEvent): void => {
      if (e.key !== 'Escape') triggerExit()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [correct, triggerExit])

  const animationType = exiting ? OPPOSITE[animation] : animation
  const dir = animationType.replace('-slide', '')
  const cls = `transition-screen ${dir === 'fade' ? 'fade' : 'slide'}-${exiting ? 'out' : 'in'}${dir === 'fade' ? '' : `-${dir}`}`

  return (
    <div className={cls} onClick={triggerExit}>
      <p className={`transition-verdict ${correct ? 'correct' : 'wrong'}`}>
        {correct ? 'Bon !' : 'Raté...'}
      </p>
      {!correct && history !== '' && (
        <LatexText className="transition-history">{history}</LatexText>
      )}
      {!correct && <p className="transition-hint">Touchez pour continuer</p>}
    </div>
  )
}

export default TransitionScreen
