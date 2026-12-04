import type { Metadata } from "next"
import type { ComponentType } from "react"
import Image from "next/image"
import { ArrowUpRight, MapPin, Newspaper, Phone } from "lucide-react"
import { FaInstagram, FaTiktok } from "react-icons/fa6"
import Accordion from "@/components/Accordion"
import Reveal from "@/components/Reveal"
import {
  alumniBenefits,
  alumniContact,
  alumniEvents,
  alumniExecutives,
  alumniIntro,
  alumniRegistrationUrl,
  alumniResources,
  type AlumniEvent,
  type AlumniMember,
} from "@/data/alumni"

export const metadata: Metadata = {
  alternates: { canonical: "/alumni" },
  title: "Alumni",
  description: "Connect with the Nile University of Nigeria alumni network, benefits, and executive community.",
}

const resourceIcons: Record<string, ComponentType<{ className?: string }>> = {
  "AlumNile Newsletter": Newspaper,
  Instagram: FaInstagram,
  TikTok: FaTiktok,
}

function MemberCard({ member }: { member: AlumniMember }) {
  return (
    <div className="flex flex-col text-center">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-gray-100 shadow-md">
        <Image
          src={member.photo}
          alt={member.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover object-top"
        />
      </div>
      <h3 className="mt-4 font-semibold text-[24px] leading-[32px] text-navy">
        {member.name}
      </h3>
      <p className="mt-1 font-normal text-[16px] leading-[32px] text-[#333435] [font-family:var(--font-manrope)]">
        {member.role}
      </p>
    </div>
  )
}

function EventCard({ event }: { event: AlumniEvent }) {
  return (
    <div className="space-y-4 px-6 py-6 text-[17px] leading-[28px] text-[#333435]">
      {event.meta && (
        <p className="text-[14px] font-semibold uppercase tracking-wide text-gold">{event.meta}</p>
      )}
      {event.image && (
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg">
          <Image
            src={event.image}
            alt={event.imageAlt ?? ""}
            fill
            sizes="(min-width: 1024px) 896px, 100vw"
            className="object-cover"
          />
        </div>
      )}
      {event.paragraphs.map((p) => (
        <p key={p.slice(0, 30)}>{p}</p>
      ))}

      {event.stats && (
        <div className="flex flex-wrap gap-6 pt-2">
          {event.stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-bold text-navy">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      )}

      {event.sessions && (
        <div>
          <h3 className="mb-3 text-[20px] font-bold text-navy">Sessions</h3>
          <ul className="space-y-3">
            {event.sessions.map((session) => (
              <li key={session.title} className="flex gap-3">
                <span className="mt-[13px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-navy" />
                <span>
                  <span className="font-semibold text-navy">{session.title}</span>
                  {" — "}
                  {session.speaker}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {event.winners && (
        <div>
          <h3 className="mb-3 text-[20px] font-bold text-navy">{event.winnersHeading ?? "Winners"}</h3>
          <ul className="space-y-2">
            {event.winners.map((winner) => (
              <li key={winner} className="flex gap-3">
                <span className="mt-[13px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold" />
                {winner}
              </li>
            ))}
          </ul>
        </div>
      )}

      {event.cta && (
        <div className="pt-2">
          <a
            href={event.cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-navy hover:text-gold"
          >
            {event.cta.label}
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
          </a>
        </div>
      )}
    </div>
  )
}

function Alumni() {
  return (
    <div>
      {/* Hero */}
      <div className="relative flex h-[360px] items-center overflow-hidden bg-navy md:h-[420px]">
        <div className="absolute inset-0 flex">
          {alumniExecutives.map((member) => (
            <div key={member.name} className="relative flex-1">
              <Image
                src={member.photo}
                alt=""
                fill
                sizes="20vw"
                priority
                className="object-cover object-top grayscale"
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-navy/70" />
        <div className="relative mx-auto w-full max-w-7xl px-6 md:px-10">
          <Reveal>
            <h1 className="font-extrabold text-[40px] leading-[44px] text-white md:text-[55px] md:leading-[60px]">
              Alumni
            </h1>
            <p className="mt-4 max-w-2xl text-[21px] leading-[32px] text-gray-100">
              Discover what some of our alumni have to say about their time at Nile
              University.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Intro */}
      <div className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-16">
        <Reveal>
          <p className="text-[19px] leading-[36px] text-[#333435]">{alumniIntro}</p>
        </Reveal>
      </div>

      {/* Events & Programmes */}
      <div className="mx-auto max-w-6xl px-6 pb-14 md:px-10 md:pb-16">
        <Reveal>
          <h2 className="mb-8 text-3xl font-bold text-navy md:text-4xl">
            Alumni Events &amp; Programmes
          </h2>
        </Reveal>
        <div className="space-y-4">
          {alumniEvents.map((event, i) => (
            <Reveal key={event.title}>
              <Accordion title={event.title} defaultOpen={i === 0}>
                <EventCard event={event} />
              </Accordion>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-[#eef2fb] px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="mb-12 text-3xl font-bold text-navy md:text-4xl">
              Why stay connected
            </h2>
          </Reveal>
          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {alumniBenefits.map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 100}>
                <div>
                  <h3 className="mb-3 text-2xl font-bold text-navy">{item.title}</h3>
                  <p className="text-[17px] leading-[30px] text-[#333435]">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Executive Committee */}
      <section className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-16">
        <Reveal>
          <h2 className="mb-10 text-center text-3xl font-bold text-navy md:text-4xl">
            Alumni Executive Committee
          </h2>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
          {alumniExecutives.map((member, i) => (
            <Reveal key={member.name} delay={(i % 3) * 80}>
              <MemberCard member={member} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Resources & Contact */}
      <div className="bg-[#eef2fb] px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
          <Reveal>
            <h2 className="mb-6 text-3xl font-bold text-navy">Resources &amp; Useful Links</h2>
            <ul className="space-y-4">
              {alumniResources.map((resource) => {
                const Icon = resourceIcons[resource.label] ?? Newspaper
                return (
                  <li key={resource.label}>
                    <a
                      href={resource.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-[19px] font-medium text-navy hover:text-gold"
                    >
                      <Icon className="h-5 w-5 flex-shrink-0 text-gold" />
                      {resource.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </Reveal>

          <Reveal delay={100}>
            <h2 className="mb-6 text-3xl font-bold text-navy">Contact Information</h2>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${alumniContact.phone}`}
                  className="flex items-start gap-3 text-[19px] font-medium text-navy hover:text-gold"
                >
                  <Phone className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold" />
                  {alumniContact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-[19px] text-[#333435]">
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold" />
                {alumniContact.address}
              </li>
            </ul>
          </Reveal>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-navy px-6 py-16 text-center md:px-10 md:py-20">
        <Reveal>
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Join the alumni network
            </h2>
            <p className="mt-4 text-[21px] leading-[32px] text-gray-200">
              Reconnect with classmates, mentor current students, and stay part of
              the Nile University community wherever you are in the world.
            </p>
            <a
              href={alumniRegistrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block border-l-[6px] border-gold bg-white px-6 py-3 text-base font-semibold text-navy transition-colors hover:bg-sand"
            >
              Register as an alumnus
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  )
}

export default Alumni
