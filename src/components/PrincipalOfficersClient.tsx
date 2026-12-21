"use client"

import { useEffect, useState } from "react"
import { ArrowRight, Mail, Phone, X } from "lucide-react"
import BlockHero from "@/components/BlockHero"
import Reveal from "@/components/Reveal"
import Image from "next/image"
import Link from "next/link"

type Officer = {
  image: string
  name: string
  title: string
  bio: string[]
  // Placeholder contacts until the real ones arrive.
  phone: string
  email: string
}

// Header photo: the main Nile University building, slightly darkened.
const heroPhotos = [
  { src: "/DSC08719-1.avif", alt: "The main Nile University of Nigeria building", position: "50% 45%" },
]

const DUMMY_PHONE = "000-000-0000"
const DUMMY_EMAIL = "name@example.com"

const DUMMY_BIO = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent euismod, nisl eget ultricies aliquam, nunc nisl aliquet nunc, quis aliquam nisl nunc quis nisl. This is placeholder biography copy and will be replaced with the officer's real profile.",
  "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Responsibilities and career highlights go here.",
]

const vc: Officer = {
  image: "/Principal%20Officers/vc.avif",
  name: "Prof. Dilli Dogo, FNAMed",
  title: "Vice-Chancellor",
  bio: DUMMY_BIO,
    phone: DUMMY_PHONE,
    email: DUMMY_EMAIL,
}

const officers: Officer[] = [
  {
    image: "/Principal%20Officers/dvca.avif",
    name: "Prof. Saleh Abdullahi",
    title: "Deputy Vice-Chancellor (Academics)",
    bio: DUMMY_BIO,
    phone: DUMMY_PHONE,
    email: DUMMY_EMAIL,
  },
  {
    image: "/Principal%20Officers/dvc.avif",
    name: "Prof. A. Prema Kirubakaran",
    title: "Deputy Vice-Chancellor (Central Admin)",
    bio: DUMMY_BIO,
    phone: DUMMY_PHONE,
    email: DUMMY_EMAIL,
  },
  {
    image: "/Principal%20Officers/reg.jpg",
    name: "Dr. Modupe Fausat Aleshinloye",
    title: "Ag. Registrar",
    bio: DUMMY_BIO,
    phone: DUMMY_PHONE,
    email: DUMMY_EMAIL,
  },
  {
    image: "/Principal%20Officers/lib.avif",
    name: "Prof. Christopher Nkiko",
    title: "University Librarian",
    bio: DUMMY_BIO,
    phone: DUMMY_PHONE,
    email: DUMMY_EMAIL,
  },
]

/** Borderless card: tall portrait, then a bold name and title. On hover (or keyboard focus) a
 * navy panel with the officer's bio and contacts slides up over the photo; clicking opens the
 * full profile modal. */
function OfficerCard({
  officer,
  onOpen,
}: {
  officer: Officer
  onOpen: (officer: Officer) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(officer)}
      className="group flex h-full w-full flex-col text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      <div className="relative aspect-[5/8] w-full overflow-hidden bg-sand">
        <Image
          src={officer.image}
          alt={officer.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top"
        />
        <div
          aria-hidden
          className="absolute inset-0 flex translate-y-full flex-col bg-navy px-8 py-10 text-white transition-[translate] duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[translate] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
        >
          <p className="line-clamp-[12] text-[16px] leading-[26px] opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-hover:delay-[300ms] group-focus-visible:opacity-100 motion-reduce:opacity-100">{officer.bio[0]}</p>
          <div className="mt-auto pt-6 opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-hover:delay-[300ms] group-focus-visible:opacity-100 motion-reduce:opacity-100">
            <p className="text-[16px] font-bold">Contacts:</p>
            <p className="mt-3 flex items-center gap-3 text-[16px]">
              <Phone className="h-4 w-4 flex-shrink-0" strokeWidth={2.25} />
              {officer.phone}
            </p>
            <p className="mt-2 flex items-center gap-3 break-all text-[16px]">
              <Mail className="h-4 w-4 flex-shrink-0" strokeWidth={2.25} />
              {officer.email}
            </p>
          </div>
        </div>
      </div>
      <h3 className="mt-7 text-[28px] font-bold leading-[34px] text-dark">{officer.name}</h3>
      <p className="mt-2 text-[18px] leading-[28px] text-dark">{officer.title}</p>
    </button>
  )
}

function OfficerModal({
  officer,
  onClose,
}: {
  officer: Officer
  onClose: () => void
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${officer.name} profile`}
    >
      <div
        className="animate-fade-in-up relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-lg bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close profile"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-navy transition-colors hover:bg-sand"
        >
          <X className="h-5 w-5" strokeWidth={2} />
        </button>

        <div className="grid gap-6 sm:grid-cols-[240px_1fr]">
          <div className="relative h-full max-h-64 w-full sm:max-h-none">
            <Image
              src={officer.image}
              alt={officer.name}
              fill
              sizes="240px"
              className="object-cover object-top"
            />
          </div>
          <div className="p-6 sm:py-8 sm:pr-8">
            <h2 className="text-2xl font-bold text-navy">{officer.name}</h2>
            <p className="mt-1 text-base text-gold">{officer.title}</p>
            <span className="mt-3 block h-1 w-12 rounded bg-gold" />
            <div className="mt-5 space-y-4 font-normal text-[16px] leading-[32px] text-[#333435]">
              {officer.bio.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PrincipalOfficersClient() {
  const [active, setActive] = useState<Officer | null>(null)

  return (
    <div>
      <BlockHero
        photos={heroPhotos}
        dim
        eyebrow="Our Leadership"
        title="Principal Officers"
        description="Meet the Vice-Chancellor and principal officers leading Nile University of Nigeria."
      />

      {/* Vice-Chancellor feature: text left, portrait right with a green block offset behind it. */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-20 md:px-10 md:pb-28 md:pt-32">
        <div className="grid items-center gap-12 md:grid-cols-[2fr_3fr] md:gap-24">
          <Reveal>
            <h2 className="text-[36px] font-bold leading-[42px] text-dark md:text-[48px] md:leading-[56px]">
              {vc.name}
            </h2>
            <p className="mt-4 text-[17px] leading-[26px] text-gray-500">{vc.title}</p>
            <Link
              href="/vice-chancellors-welcome"
              className="group/link mt-8 inline-flex items-center gap-2 text-[16px] font-bold text-navy underline-offset-4 hover:underline"
            >
              Read the Vice-Chancellor&apos;s welcome
              <ArrowRight
                aria-hidden
                className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
              />
            </Link>
          </Reveal>
          <Reveal>
            {/* Wide landscape crop with a green block peeking out at the bottom-right corner. */}
            <div className="relative mr-5 md:mr-8">
              <div className="absolute -bottom-5 -right-5 h-[47%] w-[45%] bg-gold md:-bottom-8 md:-right-8" aria-hidden />
              <div className="relative aspect-[6/5] overflow-hidden bg-sand">
                <Image
                  src={vc.image}
                  alt={vc.name}
                  fill
                  sizes="(min-width: 768px) 680px, 100vw"
                  className="object-cover object-[50%_15%]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Other principal officers */}
      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 md:pb-28">
        <Reveal>
          <h2 className="mb-12 text-[36px] font-bold leading-tight text-dark md:text-[48px]">
            Senior Officers
          </h2>
        </Reveal>
        <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {officers.map((officer, i) => (
            <Reveal key={officer.name} delay={i * 80} className="h-full">
              <OfficerCard officer={officer} onOpen={setActive} />
            </Reveal>
          ))}
        </div>
      </section>

      {active && <OfficerModal officer={active} onClose={() => setActive(null)} />}
    </div>
  )
}

export default PrincipalOfficersClient
