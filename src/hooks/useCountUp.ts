import { useEffect, useState } from "react"

/** Counts from 0 up to `value` once `active` turns true, slowing gently as it lands
 * (ease-out expo over `duration` ms). Jumps straight to the value for reduced motion. */
export function useCountUp(value: number, active: boolean, duration = 2400) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!active) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value)
      return
    }

    let frame: number
    let start: number | null = null

    const step = (timestamp: number) => {
      if (start === null) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      setDisplay(Math.round(eased * value))
      if (progress < 1) frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [active, value, duration])

  return display
}
