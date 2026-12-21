"use client"

import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { useInView } from "../hooks/useInView"

const links = [
  { label: "Discover student life", href: "/student-services" },
  { label: "Take a virtual tour", href: "/virtual-tour" },
  { label: "Get in touch to find out more", href: "/contact" },
]

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]"

function CampusStatement() {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.25 })

  return (
    <section ref={ref} className="relative overflow-hidden">
      {/* Photo: slow settle from a gentle zoom */}
      <div
        className={`absolute inset-0 transition-[scale] duration-[2400ms] ${EASE} will-change-[scale] motion-reduce:transition-none ${
          inView ? "scale-100" : "scale-[1.12]"
        }`}
      >
        <Image
          src="/student-center.webp"
          alt="Students greeting each other outside the Nile Student Center"
          fill
          sizes="100vw"
          className="object-cover object-[50%_35%]"
        />
      </div>
      <div className="absolute inset-0 bg-black/55 md:bg-transparent md:bg-gradient-to-r md:from-black/30 md:via-black/55 md:to-black/75" />

      <div className="relative px-6 pb-12 pt-40 md:pb-20 md:pl-[57.5%] md:pr-10 md:pt-[146px]">
        {/* Headline: rise and fade */}
        <h2
          className={`max-w-[560px] text-[30px] font-light leading-[37px] text-white transition-[opacity,translate] duration-[1200ms] ${EASE} motion-reduce:transition-none md:text-[40px] md:leading-[46px] lg:text-[48px] lg:leading-[54px] ${
            inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
          style={{ transitionDelay: inView ? "200ms" : "0ms" }}
        >
          Build your future through world-class teaching, research that matters and
          real-world experience.
        </h2>

        {/* Pink box: wipes up from the bottom */}
        <ul
          className={`mt-10 w-full max-w-[374px] space-y-[20px] bg-gold px-[34px] py-[44px] transition-[clip-path] duration-[1100ms] ${EASE} motion-reduce:transition-none md:mt-[50px] md:min-h-[265px] ${
            inView ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(100%_0_0_0)]"
          }`}
          style={{ transitionDelay: inView ? "550ms" : "0ms" }}
        >
          {links.map((link, i) => (
            <li
              key={link.href}
              className={`transition-[opacity,translate] duration-700 ${EASE} motion-reduce:transition-none ${
                inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: inView ? `${1000 + i * 120}ms` : "0ms" }}
            >
              <Link
                href={link.href}
                className="group inline text-[20px] font-bold leading-[24px] text-white [font-family:var(--font-milliard)]"
              >
                <span className="decoration-2 underline-offset-4 group-hover:underline">
                  {link.label.split(" ").slice(0, -1).join(" ")}{" "}
                </span>
                <span className="whitespace-nowrap">
                  <span className="decoration-2 underline-offset-4 group-hover:underline">
                    {link.label.split(" ").at(-1)}
                  </span>
                  <ChevronRight
                    className="ml-1.5 inline-block h-4 w-4 align-[-2px] transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={2.5}
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default CampusStatement
