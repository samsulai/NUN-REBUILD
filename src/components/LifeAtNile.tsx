"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { IconType } from "react-icons"
import { FaBed, FaBriefcase, FaEarthAfrica, FaHandHoldingDollar } from "react-icons/fa6"
import { useInView } from "@/hooks/useInView"

type Card = { icon: IconType; title: string; text: string }

/** Facts here mirror the scholarships, accommodation, Honoris and employability pages. Kept to a
 * one-line title and about 60 characters of text so each card stays compact. */
const CARDS: Card[] = [
  {
    icon: FaHandHoldingDollar,
    title: "Scholarships",
    text: "Merit, sibling and sports scholarships to help fund your degree.",
  },
  {
    icon: FaBed,
    title: "Live on campus",
    text: "Furnished, air-conditioned rooms with Wi-Fi and 24/7 security.",
  },
  {
    icon: FaEarthAfrica,
    title: "Pan-African network",
    text: "Part of Honoris United Universities, a network across Africa.",
  },
  {
    icon: FaBriefcase,
    title: "Ready for work",
    text: "A 91% employability rate, backed by employer partnerships.",
  },
]

const HEADLINE = "More than a degree."
const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]"

/** Homepage band below the news, styled after exoura.com's "Why Exoura" section: one colour
 * family (a deep navy overlay on the campus photo, tonal navy cards) with green as the single
 * accent on the eyebrow and solid icons. On entering view: the photo settles from a slow zoom, the headline rises word by word, and
 * the cards lift in one after another with their icons popping in. */
function LifeAtNile() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.2 })
  const show = (on: string, off: string) => (inView ? on : off)

  return (
    <section ref={ref} className="relative isolate overflow-hidden px-6 py-24 text-white md:py-[120px]">
      {/* Background photo: zooms out and settles */}
      <Image
        src="/student-center.webp"
        alt=""
        fill
        sizes="100vw"
        className={`-z-20 object-cover object-[50%_35%] transition-[scale] duration-[2600ms] ${EASE} motion-reduce:transition-none ${show("scale-100", "scale-[1.18]")}`}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[#0b1f45]/[0.92]"
      />

      <div className="mx-auto grid max-w-[1190px] items-center gap-14 lg:grid-cols-[minmax(0,480px)_minmax(0,600px)] lg:justify-between lg:gap-10">
        <div>
          <p
            className={`text-[17px] font-semibold text-gold-light [font-family:var(--font-milliard)] transition-[opacity,translate] duration-700 ${EASE} motion-reduce:transition-none ${show("translate-y-0 opacity-100", "translate-y-3 opacity-0")}`}
          >
            Life at Nile
          </p>
          <h2 className="mt-6 text-[44px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[62px]">
            {HEADLINE.split(" ").map((word, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span
                  className={`inline-block transition-[translate] duration-[1000ms] ${EASE} motion-reduce:transition-none ${show("translate-y-0", "translate-y-[110%]")}`}
                  style={{ transitionDelay: `${150 + i * 90}ms` }}
                >
                  {word}
                  {i < HEADLINE.split(" ").length - 1 && "\u00a0"}
                </span>
              </span>
            ))}
          </h2>
          <p
            className={`mt-6 text-[18px] leading-[1.65] text-white/85 transition-[opacity,translate] delay-[550ms] duration-[900ms] ${EASE} motion-reduce:transition-none ${show("translate-y-0 opacity-100", "translate-y-5 opacity-0")}`}
          >
            Learn in a supportive community, live on a secure campus in Abuja and graduate ready for
            work, with the backing of a network that spans the continent.
          </p>
          <div
            className={`mt-8 transition-[opacity,translate] delay-[700ms] duration-[900ms] ${EASE} motion-reduce:transition-none ${show("translate-y-0 opacity-100", "translate-y-5 opacity-0")}`}
          >
            <Link
              href="/virtual-tour"
              className="group inline-flex items-center gap-2 border-l-[6px] border-gold bg-white px-6 py-3 text-base font-semibold text-navy transition-colors hover:bg-[#eef2fb]"
            >
              Take a virtual tour
              <ArrowRight className="h-4 w-4 transition-[translate] duration-300 group-hover:translate-x-1" strokeWidth={2.25} />
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {CARDS.map(({ icon: Icon, title, text }, i) => {
            const delay = 350 + i * 130
            return (
              <div
                key={title}
                className={`transition-[opacity,translate,filter] duration-[1000ms] ${EASE} motion-reduce:transition-none ${show("translate-y-0 opacity-100 blur-0", "translate-y-12 opacity-0 blur-[6px]")}`}
                style={{ transitionDelay: `${delay}ms` }}
              >
                <div className="group relative flex h-full flex-col gap-3 overflow-hidden rounded-[18px] border border-white/10 bg-[#163062] p-8 transition-[translate,background-color,border-color] duration-500 ease-out hover:-translate-y-1.5 hover:border-gold-light/50 hover:bg-[#1a3870] motion-reduce:transition-none">
                  {/* Light sweep across the card on hover */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-[translate] duration-[900ms] ease-out group-hover:translate-x-[520%] motion-reduce:hidden"
                  />
                  <span
                    className={`mb-4 inline-block transition-[scale,rotate,opacity] duration-700 ${EASE} motion-reduce:transition-none ${show("scale-100 rotate-0 opacity-100", "scale-50 -rotate-45 opacity-0")}`}
                    style={{ transitionDelay: `${delay + 350}ms` }}
                  >
                    <Icon
                      className="h-7 w-7 text-gold-light transition-[scale] duration-500 group-hover:scale-125"
                      aria-hidden
                    />
                  </span>
                  <h3 className="text-[22px] font-bold leading-[1.3]">{title}</h3>
                  <p className="text-[16px] leading-[1.65] text-white/75">{text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default LifeAtNile
