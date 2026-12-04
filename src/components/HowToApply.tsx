"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, ChevronRight, FileText, Mail, Search } from "lucide-react"
import Reveal from "./Reveal"

const STEPS = [
  { title: "Submit your application", icon: FileText },
  { title: "We review your documents", icon: Search },
  { title: "Receive your offer", icon: Mail },
  { title: "Complete registration", icon: CheckCircle2 },
]

function HowToApply({ levelLabel }: { levelLabel?: string }) {
  const [active, setActive] = useState(0)
  const trackRef = useRef<HTMLOListElement>(null)

  const goTo = (i: number) => {
    setActive(i)
    const track = trackRef.current
    const card = track?.children[i] as HTMLElement | undefined
    if (!track || !card) return
    const maxScroll = track.scrollWidth - track.clientWidth
    track.scrollTo({ left: Math.min(card.offsetLeft - track.offsetLeft, maxScroll), behavior: "smooth" })
  }

  const next = () => goTo((active + 1) % STEPS.length)

  return (
    <section className="bg-white px-6 py-14 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="mb-2 text-3xl font-bold text-navy md:text-4xl">How to Apply</h2>
          <p className="mb-8 max-w-2xl text-[17px] leading-[28px] text-gray-500">
            {levelLabel
              ? `Your path to ${levelLabel} study at Nile University, from application to registration.`
              : "Your path to Nile University, from application to registration."}
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="grid gap-4 md:grid-cols-[324px_1fr]">
            <Link
              href="/contact"
              className="group relative flex min-h-[309px] flex-col justify-end overflow-hidden rounded-[22px]"
            >
              <Image
                src="/DSC00304-scaled.avif"
                alt="Nile University students on campus"
                fill
                sizes="(min-width: 768px) 324px, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="relative flex flex-col gap-1.5 p-7">
                <strong className="text-[22px] font-bold text-white">How It Works</strong>
                <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-white">
                  Learn More
                  <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-navy">
                    <ChevronRight className="h-3 w-3 text-white" strokeWidth={3} />
                  </span>
                </span>
              </div>
            </Link>

            <div className="relative flex items-center gap-2 rounded-[22px] bg-dark py-[22px] pl-[30px] pr-3">
              <ol
                ref={trackRef}
                aria-label="Application steps"
                className="flex flex-1 gap-5 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {STEPS.map((step, i) => (
                  <li key={step.title} className="flex-none scroll-ml-[30px]" style={{ flexBasis: 248 }}>
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={i === active ? "step" : undefined}
                      className={`flex h-[265px] w-full flex-col justify-between rounded-[18px] p-7 text-left transition-colors duration-300 ${
                        i === active ? "bg-navy" : "bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      <span className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-white">
                        <step.icon className="h-6 w-6 text-navy" strokeWidth={2} />
                      </span>
                      <span className="max-w-[170px] text-[22px] font-bold leading-[1.3] text-white">
                        {step.title}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
              <button
                type="button"
                onClick={next}
                aria-label="Next step"
                className="flex h-11 w-11 flex-none items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
              >
                <ChevronRight className="h-6 w-6" strokeWidth={2.4} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default HowToApply
