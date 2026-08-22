import { useEffect, useRef } from 'react'

const NEAR_EASING = 0.09
const FAR_EASING = 0.035
const SETTLE_THRESHOLD = 0.0005

export default function PointerGlow() {
  const ref = useRef(null)

  useEffect(() => {
    const glow = ref.current
    const host = glow?.parentElement
    if (!host) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches
    if (prefersReducedMotion || !hasFinePointer) return

    const target = { x: 0.5, y: 0.35 }
    const near = { x: 0.5, y: 0.35 }
    const far = { x: 0.5, y: 0.35 }
    let frame = null

    const step = () => {
      near.x += (target.x - near.x) * NEAR_EASING
      near.y += (target.y - near.y) * NEAR_EASING
      far.x += (target.x - far.x) * FAR_EASING
      far.y += (target.y - far.y) * FAR_EASING

      glow.style.setProperty('--glow-near-x', `${(near.x * 100).toFixed(2)}%`)
      glow.style.setProperty('--glow-near-y', `${(near.y * 100).toFixed(2)}%`)
      glow.style.setProperty('--glow-far-x', `${(far.x * 100).toFixed(2)}%`)
      glow.style.setProperty('--glow-far-y', `${(far.y * 100).toFixed(2)}%`)

      const settled =
        Math.abs(target.x - far.x) < SETTLE_THRESHOLD &&
        Math.abs(target.y - far.y) < SETTLE_THRESHOLD

      frame = settled ? null : requestAnimationFrame(step)
    }

    const handlePointerMove = (event) => {
      const rect = glow.getBoundingClientRect()
      target.x = (event.clientX - rect.left) / rect.width
      target.y = (event.clientY - rect.top) / rect.height
      if (frame === null) frame = requestAnimationFrame(step)
    }

    host.addEventListener('pointermove', handlePointerMove, { passive: true })

    return () => {
      host.removeEventListener('pointermove', handlePointerMove)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [])

  return <div ref={ref} aria-hidden="true" className="pointer-glow" />
}
