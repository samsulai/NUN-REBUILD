"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { ChevronDown, Search, X } from "lucide-react"
import logo from "../assets/nile-logo.svg"
import MenuDrawer from "./MenuDrawer"
import SearchOverlay from "./SearchOverlay"
import type { SearchEntry } from "@/data/siteIndex"

type DropdownLink = { label: string; to: string | null }
type DropdownColumn = { heading: string; links: DropdownLink[] }
type Dropdown = { columns: DropdownColumn[] }
type NavLink = { label: string; to: string | null; dropdown?: Dropdown }

const aboutDropdown: Dropdown = {
  columns: [
    {
      heading: "Leadership & Reports",
      links: [
        { label: "Vice Chancellor's Welcome Message", to: "/vice-chancellors-welcome" },
        { label: "Organisation Chart", to: "/organisation-chart" },
        { label: "Principal Officers", to: "/principal-officers" },
        { label: "Faculty Staff", to: "/staff" },
        { label: "Employability Report", to: "/employability-report" },
        { label: "Honoris Impact Report 2025", to: "/honoris-impact-report" },
      ],
    },
    {
      heading: "Community",
      links: [
        { label: "Honoris United Universities", to: "/honoris-united-universities" },
        { label: "Alumni", to: "/alumni" },
        { label: "TEDx Nile University", to: "https://tedx.nileuniversity.edu.ng/" },
        { label: "Our Partners", to: "/partners" },
        { label: "Virtual Tour", to: "/virtual-tour" },
      ],
    },
  ],
}

const studyDropdown: Dropdown = {
  columns: [
    {
      heading: "Admissions & Programmes",
      links: [
        { label: "Screen Now (Undergraduate Screening Portal)", to: null },
        { label: "Apply Now (Postgraduate)", to: null },
        { label: "Undergraduate Courses", to: "/undergraduate" },
        { label: "Postgraduate Courses", to: "/postgraduate" },
        { label: "School of Preliminary Studies", to: "/sps" },
        { label: "Nile Consult & Services Ltd.", to: "https://nileconsultservices.com/" },
        { label: "Nile Digital Education", to: "https://online.nileuniversity.edu.ng/" },
      ],
    },
    {
      heading: "Resources",
      links: [
        { label: "Tuition Fees", to: "/tuition-fees" },
        { label: "Download Prospectus", to: "/prospectus" },
        { label: "Nile Welcome Booklet", to: "/welcome-booklet" },
        { label: "Scholarships & Discounts", to: "/scholarships-discounts" },
        { label: "Academic Calendar", to: "/academic-calendar" },
        { label: "SIWES", to: "/siwes" },
        { label: "Student Information System", to: null },
      ],
    },
  ],
}

const studentLifeDropdown: Dropdown = {
  columns: [
    {
      heading: "Student Experience",
      links: [
        { label: "Virtual Tour", to: "/virtual-tour" },
        { label: "Student Experience", to: "/student-services" },
        { label: "Student Accommodation", to: "/student-accommodation" },
      ],
    },
    {
      heading: "Resources & Activities",
      links: [
        { label: "Student Handbook", to: null },
        { label: "Clubs & Activities", to: null },
        { label: "Mystique Magazine", to: "/mystique-magazine" },
      ],
    },
  ],
}

const applyLinks: DropdownLink[] = [
  { label: "SPS", to: "/sps" },
  { label: "Undergraduate", to: "/undergraduate" },
  { label: "Postgraduate", to: "/postgraduate" },
]

const links: NavLink[] = [
  { label: "About Nile", to: null, dropdown: aboutDropdown },
  { label: "Study & Admissions", to: null, dropdown: studyDropdown },
  { label: "Campus Life", to: null, dropdown: studentLifeDropdown },
  { label: "News & Media", to: "/news" },
  { label: "Contact Us", to: "/contact" },
  { label: "Blog", to: "/blog" },
]

const spsLinks: NavLink[] = [
  { label: "Programme Structure", to: null },
  { label: "Pay Fees", to: null },
  { label: "Apply Now", to: null },
  { label: "Sign In", to: null },
]

function Navbar({ searchIndex }: { searchIndex: SearchEntry[] }) {
  const pathname = usePathname()
  const isSps = pathname.startsWith("/sps")
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const headerRef = useRef<HTMLElement>(null)
  const [panelTop, setPanelTop] = useState(0)
  // Last dropdown shown, so the panel keeps its content while it slides away
  const [shownMenu, setShownMenu] = useState<string | null>(null)

  // Keep the mega panel filling the rest of the screen, even as the page scrolls
  useEffect(() => {
    if (!openMenu) return
    const update = () => setPanelTop(headerRef.current?.getBoundingClientRect().bottom ?? 0)
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [openMenu])

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-gray-200 bg-white"
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="flex items-center justify-between px-6 py-4 md:px-10">
        <Link href="/">
          {isSps ? (
            <Image
              src="/sps-logo.avif"
              alt="Nile University School of Preliminary Studies"
              width={700}
              height={200}
              className="h-10 w-auto md:h-12"
              priority
            />
          ) : (
            <Image
              src={logo}
              alt="Nile University of Nigeria"
              className="h-10 w-auto md:h-11"
              priority
            />
          )}
        </Link>

        <nav className="hidden items-center gap-6 text-[20px] font-medium not-italic leading-[30px] text-gray-600 lg:flex">
          {(isSps ? spsLinks : links).map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => {
                setOpenMenu(link.dropdown ? link.label : null)
                if (link.dropdown) setShownMenu(link.label)
              }}
            >
              {link.to ? (
                <Link
                  href={link.to}
                  className="relative flex items-center gap-1 py-1 transition-colors hover:text-navy after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  href="#"
                  className="relative flex items-center gap-1 py-1 transition-colors hover:text-navy after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                  {link.dropdown && (
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        openMenu === link.label ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </a>
              )}

            </div>
          ))}
        </nav>

        <div className="flex items-center gap-5 lg:ml-6">
          <button
            type="button"
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((v) => !v)}
            className="hidden text-navy transition-colors hover:text-gold lg:block"
          >
            {searchOpen ? (
              <X className="h-[22px] w-[22px]" strokeWidth={2.5} />
            ) : (
              <Search className="h-[22px] w-[22px]" strokeWidth={2.5} />
            )}
          </button>

          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("Apply Now")}
          >
            {!isSps && (
              <a
                href="#"
                className="hidden items-center gap-1.5 rounded-full bg-navy px-6 py-2.5 text-base font-medium text-white transition-colors hover:bg-navy-light sm:flex"
              >
                Apply Now
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    openMenu === "Apply Now" ? "rotate-180" : ""
                  }`}
                />
              </a>
            )}

            {!isSps && openMenu === "Apply Now" && (
              <div className="animate-fade-in-up absolute right-0 top-full z-50 pt-4">
                <ul className="w-56 space-y-1 border border-gray-100 bg-white/90 p-3 shadow-xl backdrop-blur-md">
                  {applyLinks.map((item) => {
                    const linkClass =
                      "block rounded px-3 py-2 not-italic font-normal text-[16px] leading-[28px] text-[#333435] transition-colors hover:bg-sand hover:text-navy"
                    return (
                      <li key={item.label}>
                        {item.to ? (
                          <Link href={item.to} className={linkClass}>
                            {item.label}
                          </Link>
                        ) : (
                          <a href="#" className={linkClass}>
                            {item.label}
                          </a>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
          </div>

          {/* Hamburger: two sharp bars, like mdx.ac.ae */}
          <button
            type="button"
            onClick={() => {
              setOpenMenu(null)
              setMenuOpen(true)
            }}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="group/burger flex h-10 w-10 flex-col items-center justify-center gap-[7px]"
          >
            <span className="block h-[2.5px] w-7 bg-navy transition-all duration-300 group-hover/burger:w-5" />
            <span className="block h-[2.5px] w-7 bg-navy" />
          </button>
        </div>
      </div>

      {/* Desktop mega panel: full-width navy, mdx.ac.ae style */}
      {(() => {
        const active = (isSps ? spsLinks : links).find((l) => l.label === shownMenu && l.dropdown)
        const isOpen = !!active && openMenu === active.label
        const items = active?.dropdown?.columns.flatMap((c) => c.links) ?? []
        const colCount = Math.max(1, Math.min(4, Math.ceil(items.length / 4)))
        const perCol = Math.ceil(items.length / colCount)
        const cols = Array.from({ length: colCount }, (_, i) => items.slice(i * perCol, (i + 1) * perCol))
        const linkClass =
          "text-[19px] font-medium leading-[27px] text-white transition-colors duration-200 hover:text-gold-light"
        return (
          <div
            aria-hidden={!isOpen}
            className={`absolute inset-x-0 top-full hidden overflow-hidden bg-navy text-white transition-[clip-path] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:block ${
              isOpen
                ? "duration-[900ms] [clip-path:inset(0_0_0_0)]"
                : "pointer-events-none duration-500 [clip-path:inset(0_0_100%_0)]"
            }`}
            style={{ height: `calc(100dvh - ${panelTop}px + 4px)` }}
          >
            {/* Dotted map of Nigeria with a pin on Abuja (mdx.ac.ae style) */}
            <div aria-hidden className="pointer-events-none absolute left-10 top-[170px] w-[300px] xl:w-[340px]">
              <Image src="/nigeria-dots.svg" alt="" width={484} height={390} className="w-full opacity-30" />
              {/* Pin tip sits on Abuja (7.49°E, 9.06°N) in the map's coordinates */}
              <svg
                viewBox="0 0 24 32"
                className="absolute left-[40.4%] top-[50.2%] h-8 w-6 -translate-x-1/2 -translate-y-full drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]"
              >
                <path
                  d="M12 0C5.4 0 0 5.3 0 11.9 0 20.8 12 32 12 32s12-11.2 12-20.1C24 5.3 18.6 0 12 0z"
                  fill="#75b947"
                />
                <circle cx="12" cy="11.5" r="4.2" fill="#1b4e9e" />
              </svg>
            </div>
            {active && (
            <div
              key={active.label}
              className="animate-mega-content relative grid grid-cols-[minmax(0,26fr)_minmax(0,74fr)] gap-10 px-10 pb-16 pt-12"
            >
              <p className="text-[34px] font-black uppercase leading-[1.05] [font-family:var(--font-milliard)] xl:text-[40px]">
                {active.label}
              </p>
              <div className="grid grid-cols-4">
                {cols.map((col, i) => (
                  <ul key={i} className="space-y-[26px] border-l border-white/20 pl-6 pr-6">
                    {col.map((item) => (
                      <li key={item.label}>
                        {item.to?.startsWith("http") ? (
                          <a href={item.to} target="_blank" rel="noopener noreferrer" className={linkClass}>
                            {item.label}
                          </a>
                        ) : item.to ? (
                          <Link href={item.to} onClick={() => setOpenMenu(null)} className={linkClass}>
                            {item.label}
                          </Link>
                        ) : (
                          <a href="#" className={linkClass}>
                            {item.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
            )}
          </div>
        )
      })()}

      <MenuDrawer
        open={menuOpen}
        onClose={closeMenu}
        sections={isSps ? spsLinks : links}
      />

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} searchIndex={searchIndex} />
    </header>
  )
}

export default Navbar
