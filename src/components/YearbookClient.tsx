"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, Loader2, Mail } from "lucide-react"
import Reveal from "./Reveal"

const LEAD_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbzLRy8OyzGza6DWr0pheg1cSI_qn2A6V_EyaN2_dLYptnepdz8HSWgjl8h0-qV1Iipq5A/exec"

const slideshowImages = ["/postgraduate-graduation.jpg", "/hero-undergrad-group.webp", "/student-center.webp"]

function GraduandsSlideshow() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % slideshowImages.length), 4000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="relative h-[320px] w-full overflow-hidden md:h-[480px] lg:h-[560px]">
      {slideshowImages.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt="Nile Business School graduands"
          fill
          sizes="100vw"
          priority={i === 0}
          className={`object-cover transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </div>
  )
}

function YearbookClient() {
  const [email, setEmail] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await fetch(LEAD_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ email, source: "NBS Digital Yearbook" }),
      })
    } catch (err) {
      console.error("Yearbook lead capture submission failed", err)
    } finally {
      setSubmitting(false)
      setSubmitted(true)
    }
  }

  return (
    <div>
      {/* Full-bleed banner */}
      <GraduandsSlideshow />

      {/* Full-width CTA band */}
      <div className="bg-navy px-6 py-14 text-center md:px-10 md:py-16">
        <Reveal>
          {submitted ? (
            <div className="mx-auto max-w-xl">
              <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.2em] text-gold">
                Nile Business School &middot; Digital Yearbook
              </p>
              <CheckCircle2 className="mx-auto mb-4 h-10 w-10 text-gold" strokeWidth={1.75} />
              <h1 className="font-extrabold text-[28px] leading-[36px] text-white md:text-[34px] md:leading-[42px]">
                You&apos;re all set!
              </h1>
              <p className="mx-auto mt-4 text-[17px] leading-[28px] text-gray-300">
                Check your inbox &mdash; we&apos;re sending the NBS Digital Yearbook to{" "}
                <span className="font-semibold text-white">{email}</span> right away.
              </p>
            </div>
          ) : (
            <div className="mx-auto max-w-xl">
              <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.2em] text-gold">
                Nile Business School &middot; Digital Yearbook
              </p>
              <h1 className="font-extrabold text-[28px] leading-[36px] text-white md:text-[34px] md:leading-[42px]">
                Your Yearbook is Just a Click Away!
              </h1>
              <p className="mx-auto mt-4 text-[17px] leading-[28px] text-gray-300">
                Enter your email address below, and we&apos;ll send the NBS Digital Yearbook
                directly to your inbox.
              </p>
              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-8 flex max-w-md overflow-hidden rounded-full bg-white shadow-sm"
              >
                <label className="flex flex-1 items-center gap-2 pl-5">
                  <span className="sr-only">Email</span>
                  <Mail className="h-4 w-4 flex-shrink-0 text-gray-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full bg-transparent py-4 pr-2 text-[16px] text-gray-700 outline-none placeholder:text-gray-400"
                  />
                </label>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center justify-center gap-2 bg-gold px-7 text-[15px] font-semibold uppercase tracking-wide text-white transition-colors hover:bg-gold-light disabled:opacity-60"
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Submit"}
                </button>
              </form>
              <p className="mt-5 text-[14px] leading-[22px] text-gray-400">
                Please ensure you enter a valid email address so we can deliver your yearbook
                successfully.
              </p>
            </div>
          )}
        </Reveal>
      </div>

      {/* Contact line */}
      <div className="bg-white px-6 py-8 text-center md:px-10">
        <p className="text-[16px] text-[#333435]">
          If you have questions about accessing this Yearbook, please{" "}
          <Link href="/contact" className="font-semibold text-navy underline hover:text-gold">
            get in touch with us
          </Link>
          .
        </p>
      </div>
    </div>
  )
}

export default YearbookClient
