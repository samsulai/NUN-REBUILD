import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube } from "react-icons/fa6"
import CountUp from "@/components/CountUp"
import Reveal from "@/components/Reveal"
import {
  honorisCommitments,
  honorisLinks,
  honorisSocials,
  honorisStats,
  honorisVideos,
} from "@/data/honoris"

export const metadata: Metadata = {
  alternates: { canonical: "/honoris-united-universities" },
  title: "Honoris United Universities",
  description:
    "Learn about Honoris United Universities, Africa's first and largest pan-African private higher education network, of which Nile University of Nigeria is a proud member.",
}

const socialIcons: Record<string, typeof FaLinkedinIn> = {
  LinkedIn: FaLinkedinIn,
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  X: FaXTwitter,
  YouTube: FaYoutube,
}

function HonorisUnitedUniversities() {
  return (
    <div>
      {/* Hero */}
      <div className="relative flex h-[360px] items-center overflow-hidden bg-navy md:h-[420px]">
        <div className="relative mx-auto w-full max-w-7xl px-6 md:px-10">
          <Reveal>
            <h1 className="font-extrabold text-[40px] leading-[44px] text-white md:text-[55px] md:leading-[60px]">
              Honoris United Universities
            </h1>
            <p className="mt-4 max-w-2xl text-[19px] leading-[30px] text-gray-100">
              Africa&rsquo;s first and largest pan-African private higher education network &mdash;
              of which Nile University of Nigeria is a proud member institution.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Intro */}
      <div className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-16">
        <Reveal>
          <div className="space-y-5 text-[19px] leading-[30px] text-[#333435]">
            <p>
              <a
                href={honorisLinks.website}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-navy underline hover:text-gold"
              >
                Honoris United Universities
              </a>{" "}
              is committed to transforming lives through relevant education for lifetime success.
              Its approach is built on collaborative intelligence, cultural agility and mobile
              mindsets, preparing leaders and professionals with an entrepreneurial mindset and
              21st-century skills.
            </p>
            <p>
              Honoris has been recognised as a New Champion by the World Economic Forum, and its
              network spans more than 115,000 students across 76 campuses in 26 cities.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 aspect-video w-full overflow-hidden rounded-lg bg-black">
            <iframe
              src={honorisVideos.intro}
              title="Introducing Honoris United Universities"
              className="h-full w-full"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-10 space-y-5 text-[19px] leading-[30px] text-[#333435]">
            <p>
              The network brings together 16 institutions &mdash; multidisciplinary universities,
              specialised schools, technical and vocational institutes, and contact, distance and
              online institutions &mdash; with more than 1.2 million lives transformed and over
              250 years of combined academic experience.
            </p>
            <p>
              Academic partnerships and exchange programmes connect the network with more than 250
              universities across Europe, North America and Asia, alongside over 1,300 employer
              partners and more than 520 degrees spanning Medicine, Health Sciences, Engineering,
              IT, Business, Law, Architecture, Digital and Creative Arts, Fashion and Design,
              Media, Political Science and Education.
            </p>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-10 aspect-video w-full overflow-hidden rounded-lg bg-black">
            <iframe
              src={honorisVideos.network}
              title="The Honoris United Universities network"
              className="h-full w-full"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>

      {/* Stats */}
      <div className="bg-[#eef2fb] px-6 py-14 md:px-10 md:py-16">
        <Reveal>
          <h2 className="mx-auto mb-10 max-w-4xl text-center text-2xl font-bold uppercase leading-snug text-navy md:text-3xl">
            A diverse community of post-secondary institutions with over 250 years of academic
            experience
          </h2>
        </Reveal>
        <Reveal>
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-x-4 gap-y-10 bg-navy px-6 py-12 text-center text-white md:grid-cols-4">
            {honorisStats.map((stat) => (
              <div key={stat.label}>
                <div className="mb-2 text-[40px] font-semibold leading-[44px] md:text-[48px] md:leading-[52px]">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-[15px] leading-[22px] text-white/90">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Honoris Values */}
      <div className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-16">
        <Reveal>
          <h2 className="mb-5 text-3xl font-bold text-navy md:text-4xl">Honoris Values</h2>
          <div className="space-y-5 text-[19px] leading-[30px] text-[#333435]">
            <p>
              Collaborative intelligence, cultural agility and mobile mindsets sit at the heart of
              how Honoris prepares leaders for a globalised world. The network combines its
              members&rsquo; expertise to develop African talent for competitive labour and
              start-up markets, champions new delivery methods and technologies, and designs
              academic models for Africa&rsquo;s educational challenges &mdash; including
              employability and life skills for the Fourth Industrial Revolution.
            </p>
            <p className="border-l-4 border-navy bg-[#f8f9fb] px-5 py-4 text-[17px] leading-[27px]">
              In 2022, Honoris was recognised as a New Champion by the World Economic Forum and
              received the{" "}
              <a
                href={honorisLinks.wefAward}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-navy underline hover:text-gold"
              >
                New Champions Award for Excellence in Adaptive Capacity
              </a>
              .
            </p>
          </div>
        </Reveal>
      </div>

      {/* Focus on Employability */}
      <div className="bg-[#eef2fb] px-6 py-14 md:px-10 md:py-16">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="mb-5 text-3xl font-bold text-navy md:text-4xl">
              Focus on Employability
            </h2>
            <div className="space-y-5 text-[19px] leading-[30px] text-[#333435]">
              <p>
                Honoris graduates enjoy superior employment outcomes, thanks to a comprehensive,
                mandatory work-readiness programme built into every curriculum &mdash; covering
                soft skills, digital capabilities and real-world competencies.
              </p>
              <p>
                <a
                  href={honorisLinks.employabilityReport}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-navy underline hover:text-gold"
                >
                  86% of Honoris graduates gain access to the job market within 6 months of
                  graduating
                </a>
                , supported by more than 1,300 employer partnerships at national, pan-African and
                global levels, and 26 career centres across the network &mdash; both physical and
                digital.
              </p>
              <p>
                <a
                  href={honorisLinks.impactReport}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-navy underline hover:text-gold"
                >
                  Honoris demonstrates a contribution towards 12 of the 17 United Nations
                  Sustainable Development Goals
                </a>
                , a collective effort toward 2030 that involves employees, partners, governments,
                regulators, communities, employers and academic organisations.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Approach to Academic Excellence */}
      <div className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-16">
        <Reveal>
          <h2 className="mb-5 text-3xl font-bold text-navy md:text-4xl">
            Honoris Approach to Academic Excellence
          </h2>
          <p className="mb-8 text-[19px] leading-[30px] text-[#333435]">
            Programmes, employability initiatives, exclusive partnerships, international faculty
            and teaching methods all serve a single mission: Education for Impact. Honoris United
            Universities&rsquo; commitment to its students and their families includes:
          </p>
          <ul className="space-y-4">
            {honorisCommitments.map((item, i) => (
              <li key={item.slice(0, 30)} className="flex gap-4">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-[17px] leading-[28px] text-[#333435]">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[19px] font-semibold leading-[30px] text-navy">
            1 in 5 students in private higher education in Africa choose a Honoris institution.
          </p>
        </Reveal>
      </div>

      {/* Engage */}
      <div className="bg-navy px-6 py-14 text-center md:px-10 md:py-16">
        <Reveal>
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Engage with the Honoris United Universities community
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[17px] leading-[28px] text-gray-300">
            Follow Honoris United Universities on digital platforms, or visit{" "}
            <a
              href={honorisLinks.website}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline hover:text-gold"
            >
              honoris.net
            </a>
            .
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {honorisSocials.map((social) => {
              const Icon = socialIcons[social.label]
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy transition-transform hover:scale-110"
                >
                  <Icon className="h-5 w-5" />
                </a>
              )
            })}
          </div>
        </Reveal>
      </div>

      {/* CTA */}
      <div className="px-6 py-14 text-center md:px-10 md:py-16">
        <Reveal>
          <a
            href={honorisLinks.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-l-[6px] border-gold bg-navy px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-navy-light"
          >
            Visit honoris.net
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
          </a>
        </Reveal>
      </div>
    </div>
  )
}

export default HonorisUnitedUniversities
