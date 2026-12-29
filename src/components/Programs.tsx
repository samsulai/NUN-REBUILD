"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Reveal from "./Reveal"
import { useInView } from "../hooks/useInView"

type PathwayLink = { label: string; to: string }

type Pathway = {
  title: string
  description: string
  links: PathwayLink[]
  /** Panel background, text colour and the colour of the divider lines between links. */
  panel: string
  divider: string
}

// Colour-block columns (inspired by maaun.edu.ng's academics section), stretched to equal height.
const pathways: Pathway[] = [
  {
    title: "School of Preliminary Studies",
    description:
      "Get ready for A-level exams and open a pathway to 200-level direct entry admission.",
    links: [
      { label: "A-Level Programme", to: "/sps" },
      { label: "Tuition Fees", to: "/tuition-fees" },
    ],
    panel: "bg-mustard text-dark",
    divider: "border-dark/25",
  },
  {
    title: "Undergraduate",
    description: "More than 50 degree options across eight faculties and colleges.",
    links: [
      { label: "Undergraduate Courses", to: "/undergraduate" },
      { label: "Tuition Fees", to: "/tuition-fees" },
      // Full faculty list, if we go back to it:
      // { label: "College of Health Sciences", to: "/undergraduate" },
      // { label: "Arts & Social Sciences", to: "/undergraduate" },
      // { label: "Computing", to: "/undergraduate" },
      // { label: "Engineering", to: "/undergraduate" },
      // { label: "Environmental Science", to: "/undergraduate" },
      // { label: "Law", to: "/undergraduate" },
      // { label: "Management Sciences", to: "/undergraduate" },
      // { label: "Science", to: "/undergraduate" },
    ],
    panel: "bg-navy text-white",
    divider: "border-white/30",
  },
  {
    title: "Postgraduate",
    description:
      "Advance your academic and professional journey through specialised postgraduate programmes.",
    links: [
      { label: "Master's Programmes", to: "/postgraduate" },
      { label: "Doctorate Programmes", to: "/postgraduate" },
    ],
    panel: "bg-gold text-dark",
    divider: "border-dark/25",
  },
  {
    title: "Executive Education",
    description:
      "Business education for professionals and entrepreneurs, blending industry practice with academic rigour.",
    links: [
      { label: "Nile Business School", to: "https://online.nileuniversity.edu.ng/nile-business-school/" },
      { label: "Nile Digital Education", to: "https://online.nileuniversity.edu.ng/" },
    ],
    panel: "bg-[#c2185b] text-white",
    divider: "border-white/30",
  },
]

function PathwayRow({ link, divider }: { link: PathwayLink; divider: string }) {
  const content = (
    <>
      <span>{link.label}</span>
      <ArrowRight
        aria-hidden
        className="h-4 w-4 flex-shrink-0 opacity-70 transition-transform duration-300 group-hover/row:translate-x-1 group-hover/row:opacity-100"
        strokeWidth={2.5}
      />
    </>
  )
  const className = `group/row flex items-center justify-between gap-4 border-b ${divider} py-4 text-[17px] font-bold leading-[24px] underline-offset-4 hover:underline`

  return (
    <li>
      {link.to.startsWith("http") ? (
        <a href={link.to} target="_blank" rel="noopener noreferrer" className={className}>
          {content}
        </a>
      ) : (
        <Link href={link.to} className={className}>
          {content}
        </Link>
      )}
    </li>
  )
}

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]"

function Programs() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 })

  return (
    <section className="px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="mb-12 text-[48px] font-semibold not-italic leading-[48px] text-navy">
            Academic Pathways
          </h2>
        </Reveal>

        {/* Each card slides up from below its own edge, one after another */}
        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4">
          {pathways.map((p, i) => (
            <div key={p.title} className="h-full overflow-hidden">
              <div
                className={`${p.panel} h-full px-8 pb-12 pt-10 transition-[translate] duration-[1100ms] ${EASE} motion-reduce:transition-none md:px-9 ${
                  inView ? "translate-y-0" : "translate-y-full"
                }`}
                style={{ transitionDelay: inView ? `${i * 140}ms` : "0ms" }}
              >
                <div
                  className={`transition-[opacity,translate] duration-700 ${EASE} motion-reduce:transition-none ${
                    inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                  }`}
                  style={{ transitionDelay: inView ? `${i * 140 + 450}ms` : "0ms" }}
                >
                  <h3 className="text-[28px] font-bold leading-[32px]">{p.title}</h3>
                  <p className="mt-5 text-[17px] leading-[27px] opacity-90">{p.description}</p>
                  <ul className="mt-8">
                    {p.links.map((link) => (
                      <PathwayRow key={link.label} link={link} divider={p.divider} />
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Programs
