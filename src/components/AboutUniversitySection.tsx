"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Award, GraduationCap, TrendingUp, Users } from "lucide-react"
import Reveal from "./Reveal"
import { useInView } from "../hooks/useInView"

const stats = [
  { value: 13000, suffix: "+", label: "Alumni", icon: Users },
  { value: 100, suffix: "+", label: "Degree programmes", icon: GraduationCap },
  { value: 17, suffix: "+", label: "Years of excellence", icon: Award },
  { value: 91, suffix: "%", label: "Employability rate", icon: TrendingUp },
]

function StatItem({
  value,
  suffix,
  label,
  icon: Icon,
  inView,
}: {
  value: number
  suffix: string
  label: string
  icon: typeof Users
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
    <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
      <Icon className="h-8 w-8 text-white" strokeWidth={1.75} />
      <div className="text-4xl font-bold text-white md:text-5xl">
        {display.toLocaleString()}
        {suffix}
      </div>
      <div className="text-sm font-medium uppercase tracking-wide text-gray-200">{label}</div>
    </div>
  )
}

function AboutUniversitySection() {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-[110px]">
          <Reveal>
            <div className="relative">
              <div className="absolute -bottom-5 -right-5 hidden h-2/3 w-2/3 bg-gold md:block" />
              <div className="relative aspect-[3/2] w-full overflow-hidden">
                <Image
                  src="/students-group.webp"
                  alt="Nile University of Nigeria students"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h2 className="mb-5 text-[32px] font-bold leading-[38px] text-navy md:text-[40px] md:leading-[46px]">
              Welcome to Nile University of Nigeria
            </h2>
            <div className="mb-8 space-y-4 text-[17px] leading-[28px] text-navy/80">
              <p>
                Nile University of Nigeria educates people to be the best they can be. Our
                undergraduate and postgraduate students study practical, career-focused
                programmes that prepare them for the world of work, backed by strong business
                links that give our graduates among the highest records for employment in the
                region.
              </p>
              <p>
                As a member institution of the Honoris United Universities network, Nile
                University combines rigorous academics with real industry connections &mdash;
                joining forces with employers, businesses and research organisations to open
                doors our graduates are ready to walk through.
              </p>
            </div>
            <Link
              href="/vice-chancellors-welcome"
              className="group inline-flex items-center gap-2 bg-navy px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-navy-light"
            >
              Explore More
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white">
                <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={2.5} />
              </span>
            </Link>
          </Reveal>
        </div>
      </div>

      <div ref={ref} className="bg-navy">
        <div className="grid grid-cols-2 divide-x divide-y divide-white/10 md:grid-cols-4 md:divide-y-0">
          {stats.map((stat) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              icon={stat.icon}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutUniversitySection
