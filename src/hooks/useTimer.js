import { useEffect, useRef, useState } from 'react'

// Counts down from `seconds`, calling onExpire once when it hits zero.
// `resetKey` lets a parent restart the timer (e.g. moving to the next question).
export function useTimer({ seconds, onExpire, resetKey, paused = false }) {
  const [remaining, setRemaining] = useState(seconds)
  const expiredRef = useRef(false)
  const onExpireRef = useRef(onExpire)
  onExpireRef.current = onExpire

  useEffect(() => {
    setRemaining(seconds)
    expiredRef.current = false
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey, seconds])

  useEffect(() => {
    if (paused) return undefined
    if (remaining <= 0) {
      if (!expiredRef.current) {
        expiredRef.current = true
        onExpireRef.current?.()
      }
      return undefined
    }
    const id = setTimeout(() => setRemaining((r) => r - 1), 1000)
    return () => clearTimeout(id)
  }, [remaining, paused])

  const percentRemaining = Math.max(0, Math.round((remaining / seconds) * 100))

  return { remaining, percentRemaining, isUrgent: remaining <= 5 && remaining > 0 }
}
