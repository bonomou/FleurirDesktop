import { useCallback, useEffect, useState } from 'react'

const FADE_OUT_MS = 400

/**
 * Generic full-screen feedback between two states (success, error, info).
 * - Shows a centered message with the given color.
 * - Fades in on mount and fades out before advancing.
 * - Auto-advances after `autoAdvanceMs` when provided.
 * - Otherwise (or on click) advances via `onNext`.
 */
function FeedbackScreen({
  message,
  color,
  autoAdvanceMs,
  onNext
}: {
  message: string
  color: 'success' | 'error' | 'info'
  autoAdvanceMs?: number
  onNext: () => void
}): React.JSX.Element {
  const [exiting, setExiting] = useState(false)

  const triggerExit = useCallback(() => {
    if (exiting) return
    setExiting(true)
  }, [exiting])

  // Auto-advance: start the fade-out, then call onNext.
  useEffect(() => {
    if (autoAdvanceMs === undefined) return
    const timer = setTimeout(triggerExit, autoAdvanceMs)
    return () => clearTimeout(timer)
  }, [autoAdvanceMs, triggerExit])

  useEffect(() => {
    if (!exiting) return
    const timer = setTimeout(onNext, FADE_OUT_MS)
    return () => clearTimeout(timer)
  }, [exiting, onNext])

  const colorClass =
    color === 'success' ? 'feedback-success' : color === 'error' ? 'feedback-error' : 'feedback-info'

  return (
    <div className={`feedback-screen ${exiting ? 'fade-out' : 'fade-in'}`} onClick={triggerExit}>
      <p className={`feedback-message ${colorClass}`}>{message}</p>
    </div>
  )
}

export default FeedbackScreen