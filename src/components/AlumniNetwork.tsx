import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Reveal from "./Reveal"
import { alumniExecutives } from "@/data/alumni"

function AlumniNetwork() {
  return (
    <section className="bg-white px-6 py-16 md:px-10 md:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
        <Reveal>
          <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.2em] text-gold">
            Alumni Network
          </p>
          <h2 className="mb-5 text-[32px] font-bold leading-[38px] text-navy md:text-[40px] md:leading-[46px]">
            Join 13,000+ Nile graduates making an impact worldwide
          </h2>
          <p className="mb-8 max-w-xl text-[17px] leading-[28px] text-[#333435]">
            From mentorship and networking events to career support long after graduation, the
            Nile alumni community keeps growing stronger &mdash; wherever our graduates go next.
          </p>
          <Link
            href="/alumni"
            className="group inline-flex items-center gap-2 border-l-[6px] border-gold bg-navy px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-navy-light"
          >
            Explore Alumni Network
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.25} />
          </Link>
        </Reveal>

        <Reveal delay={100}>
          <div className="flex items-center justify-center -space-x-6 md:justify-start">
            {alumniExecutives.map((member, i) => (
              <div
                key={member.name}
                className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-white shadow-lg md:h-28 md:w-28"
                style={{ zIndex: alumniExecutives.length - i }}
              >
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  sizes="112px"
                  className="object-cover object-top"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default AlumniNetwork
