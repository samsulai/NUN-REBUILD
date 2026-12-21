"use client"

import { useInView } from "../hooks/useInView"
import { useCountUp } from "../hooks/useCountUp"

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>()
  const display = useCountUp(value, inView)

  return (
    // Tabular figures keep every digit the same width, so the number doesn't wobble as it counts
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString()}
      {suffix}
    </span>
  )
}

export default CountUp
