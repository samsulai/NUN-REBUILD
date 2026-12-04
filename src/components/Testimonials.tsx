import { Star } from "lucide-react"
import Reveal from "./Reveal"
import { testimonials } from "../data/testimonials"

const ACCENTS = [
  { border: "border-navy", fill: "fill-navy" },
  { border: "border-gold", fill: "fill-gold" },
  { border: "border-pink", fill: "fill-pink" },
  { border: "border-mustard", fill: "fill-mustard" },
]

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

function Testimonials() {
  const loop = [...testimonials, ...testimonials]

  return (
    <section className="bg-[#f8f9fb] px-6 py-16 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mx-auto mb-12 max-w-xl text-center">
            <p className="mb-2 text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0053C8]">
              Student Stories
            </p>
            <h2 className="mb-4 text-[40px] font-semibold not-italic leading-tight text-navy md:text-[48px] md:leading-[48px]">
              What Our Alumni Say
            </h2>
            <div className="mx-auto mb-5 h-1 w-16 bg-[#0053C8]" />
            <p className="text-[16px] font-normal not-italic leading-[28.8px] text-gray-500">
              Graduates share how their years at Nile shaped the careers they are
              building today.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_48px,black_calc(100%-48px),transparent)]">
            <div className="flex w-max animate-[marquee_40s_linear_infinite] gap-8 group-hover:[animation-play-state:paused]">
              {loop.map((t, i) => {
                const accent = ACCENTS[i % ACCENTS.length]
                return (
                  <div
                    key={`${t.name}-${i}`}
                    className={`flex w-[85vw] shrink-0 flex-col rounded-lg border-t-4 bg-white p-8 shadow-sm sm:w-[360px] lg:w-[400px] ${accent.border}`}
                  >
                    <div className="mb-4 flex gap-1">
                      {Array.from({ length: 5 }).map((_, star) => (
                        <Star
                          key={star}
                          className={`h-4 w-4 ${accent.fill} text-transparent`}
                          strokeWidth={0}
                        />
                      ))}
                    </div>
                    <p className="mb-8 flex-1 text-[15px] leading-[26px] text-[#333435]">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                        {initials(t.name)}
                      </div>
                      <div>
                        <p className="font-bold text-navy">{t.name}</p>
                        <p className="text-sm text-gray-500">{t.programme}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Testimonials
