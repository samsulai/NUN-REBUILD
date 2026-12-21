"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { X } from "lucide-react"
import { lockScroll } from "@/lib/scrollLock"

type DrawerLink = { label: string; to: string | null }
type DrawerSection = {
  label: string
  to: string | null
  dropdown?: { columns: { heading: string; links: DrawerLink[] }[] }
}

// Numbers already used on the homepage, so the menu never contradicts the site.
const stats = [
  { value: "13,000+", label: "Alumni" },
  { value: "100+", label: "Degree programmes" },
]

function DrawerAnchor({
  link,
  className,
  onNavigate,
  children,
}: {
  link: DrawerLink
  className: string
  onNavigate: () => void
  children: React.ReactNode
}) {
  if (!link.to) {
    return (
      <a href="#" className={className} onClick={onNavigate}>
        {children}
      </a>
    )
  }
  if (link.to.startsWith("http")) {
    return (
      <a href={link.to} target="_blank" rel="noopener noreferrer" className={className} onClick={onNavigate}>
        {children}
      </a>
    )
  }
  return (
    <Link href={link.to} className={className} onClick={onNavigate}>
      {children}
    </Link>
  )
}

/** Full-screen navy menu (mdx.ac.ae style): a story column with key numbers on the left,
 * big stacked links on the right. Sections with dropdowns open in place to show their pages. */
function MenuDrawer({
  open,
  onClose,
  sections,
}: {
  open: boolean
  onClose: () => void
  sections: DrawerSection[]
}) {
  const pathname = usePathname()
  const [expanded, setExpanded] = useState<string | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) {
      setExpanded(null)
      return
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    const unlock = lockScroll()
    closeRef.current?.focus()
    return () => {
      document.removeEventListener("keydown", onKey)
      unlock()
    }
  }, [open, onClose])

  // Sizes measured from mdx.ac.ae at a 1792px-wide window; scaled down on smaller screens.
  const bigWord =
    "inline-block border-b border-white/20 whitespace-nowrap pb-[26px] text-[30px] font-black uppercase leading-none [font-family:var(--font-milliard)] transition-colors duration-300 md:text-[44px] xl:text-[47px]"

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      className={`fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-navy text-white transition-[opacity,visibility] duration-500 ease-out motion-reduce:transition-none ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      {/* Top bar: white logo left, large thin close right */}
      <div className="flex h-[96px] flex-shrink-0 items-center justify-between border-b border-white/15 pl-6 pr-3 md:h-[123px] md:pl-[108px] md:pr-[37px]">
        <Link href="/" onClick={onClose} aria-label="Nile University of Nigeria home">
          <Image
            src="/footer-logo.png"
            alt="Nile University of Nigeria"
            width={700}
            height={200}
            className="h-[40px] w-auto md:h-[50px]"
          />
        </Link>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="text-white transition-[rotate,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[rotate] hover:rotate-90 hover:opacity-80 focus-visible:rotate-90 motion-reduce:transition-none"
        >
          <X className="h-[52px] w-[52px] md:h-[65px] md:w-[65px]" strokeWidth={1.1} />
        </button>
      </div>

      <div
        className={`mx-auto grid w-full max-w-[1358px] flex-1 content-start gap-y-16 px-6 pb-20 pt-12 transition-[translate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none md:px-10 md:pt-[136.5px] lg:grid-cols-[minmax(0,68fr)_minmax(0,32fr)] xl:px-0 ${
          open ? "translate-y-0" : "translate-y-6"
        }`}
      >
        {/* Big stacked links (first on phones) */}
        <nav className="lg:order-2 lg:pt-[5.5px]" aria-label="Main">
          <ul className="space-y-[29px]">
            {sections.map((section) => {
              const isOpen = expanded === section.label
              const isCurrent = !!section.to && section.to !== "/" && pathname.startsWith(section.to)
              const tone = isOpen || isCurrent ? "text-white" : "text-white/50 hover:text-white"
              return (
                <li key={section.label}>
                  {section.dropdown ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setExpanded(isOpen ? null : section.label)}
                        aria-expanded={isOpen}
                        className={`${bigWord} text-left ${tone}`}
                      >
                        {section.label}
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className={`overflow-hidden ${isOpen ? "visible" : "invisible"}`}>
                          <div className="grid gap-8 pt-8 sm:grid-cols-2">
                            {section.dropdown.columns.map((col) => (
                              <div key={col.heading}>
                                <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.18em] text-white/50">
                                  {col.heading}
                                </p>
                                <ul className="space-y-2">
                                  {col.links.map((item) => (
                                    <li key={item.label}>
                                      <DrawerAnchor
                                        link={item}
                                        onNavigate={onClose}
                                        className="text-[17px] leading-[26px] text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline"
                                      >
                                        {item.label}
                                      </DrawerAnchor>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <DrawerAnchor link={section} onNavigate={onClose} className={`${bigWord} ${tone}`}>
                      {section.label}
                    </DrawerAnchor>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Story column */}
        <div className="lg:order-1 lg:pr-16">
          <p className="text-[56px] font-light leading-none [font-family:var(--font-milliard)] md:text-[84px]">
            Discover Nile.
          </p>
          <p className="mt-[43.5px] max-w-[672px] text-[18px] leading-[27px] text-white">
            A leading centre of academic excellence, research and innovation in Abuja, and a member
            institution of the Honoris United Universities network.
          </p>

          <div className="mt-[67.5px] flex flex-wrap gap-y-8">
            {stats.map((s) => (
              <div key={s.label} className="min-w-[302px] pr-10">
                <p className="text-[56px] font-light leading-none [font-family:var(--font-milliard)] md:text-[76px]">
                  {s.value}
                </p>
                <p className="mt-[22px] text-[17px] leading-none text-white">{s.label}</p>
              </div>
            ))}
          </div>

          <Link
            href="/vice-chancellors-welcome"
            onClick={onClose}
            className="mt-[47px] inline-flex h-[48px] w-[185px] items-center justify-center rounded-full border-[1.5px] border-white/80 text-[18px] text-white transition-colors hover:bg-white hover:text-navy"
          >
            About Nile
          </Link>
        </div>
      </div>
    </div>
  )
}

export default MenuDrawer
