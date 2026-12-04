"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Play } from "lucide-react"
import Reveal from "./Reveal"
import { useInView } from "../hooks/useInView"

const stats = [
  { value: 13000, suffix: "+", label: "Alumni" },
  { value: 100, suffix: "+", label: "Degree programmes" },
  { value: 17, suffix: "+", label: "Years of excellence" },
  { value: 91, suffix: "%", label: "Employability rate" },
]

function StatTile({
  value,
  suffix,
  label,
  inView,
}: {
  value: number
  suffix: string
  label: string
  inView: boolean
}) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value)
      return
    }

    let frame: number
    let start: number | null = null
    const duration = 1600

    const step = (timestamp: number) => {
      if (start === null) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [inView, value])

  return (
    <div className="flex h-[144px] w-[160px] flex-col justify-center rounded-xl border border-white/20 bg-white/[0.08] px-4">
      <div className="text-[38px] font-bold leading-[38px] text-white">
        {display.toLocaleString()}
        {suffix}
      </div>
      <div className="mt-1 text-[13px] font-medium leading-[19.5px] tracking-[0.32px] text-white/70">
        {label}
      </div>
    </div>
  )
}

function CampusLifeFeature() {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <section className="relative flex min-h-[560px] items-center overflow-hidden px-6 py-16 md:px-[95px] md:py-20">
      <Image
        src="/campus-aerial.webp"
        alt="Aerial view of the Nile University campus"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#001450]/72" />

      <div className="relative mx-auto grid w-full max-w-[1280px] items-center gap-12 md:grid-cols-[1fr_336px]">
        <Reveal>
          <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.2em] text-white/70">
            Beyond the classroom
          </p>
          <h2 className="mb-5 text-[36px] font-bold leading-[42px] text-white md:text-[44px] md:leading-[50px]">
            Life at Nile University
          </h2>
          <p className="mb-8 max-w-xl text-[17px] leading-[28px] text-gray-200">
            From vibrant student clubs and annual cultural fests to internationally ranked
            sports teams and research expeditions &mdash; life at Nile is as dynamic as the
            minds it shapes.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/student-services"
              className="group inline-flex items-center gap-2 border-l-[6px] border-gold bg-[#0053C8] px-6 py-3 text-base font-semibold text-white shadow-lg transition-colors hover:bg-[#0046a8]"
            >
              Explore Campus Life
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.25} />
            </Link>
            <Link
              href="/virtual-tour"
              className="inline-flex items-center gap-2 border border-white px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white">
                <Play className="h-2.5 w-2.5 fill-current" strokeWidth={0} />
              </span>
              Virtual Tour
            </Link>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div ref={ref} className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <StatTile
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                inView={inView}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default CampusLifeFeature
