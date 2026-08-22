import { useEffect, useState } from 'react'

export function useScrolledPast(threshold) {
  const [passed, setPassed] = useState(false)

  useEffect(() => {
    let frame = null

    const measure = () => {
      frame = null
      setPassed(window.scrollY > threshold)
    }

    const schedule = () => {
      if (frame === null) frame = requestAnimationFrame(measure)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })

    return () => {
      window.removeEventListener('scroll', schedule)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [threshold])

  return passed
}
