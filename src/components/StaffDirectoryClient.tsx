"use client"

import { useMemo, useState, type ReactNode } from "react"
import { ChevronDown, Search } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import Reveal from "@/components/Reveal"
import { staffFaculties, type StaffPerson } from "@/data/staff"

/** Initials for staff without a photo, ignoring honorifics like Prof./Dr./Engr. */
function initials(name: string) {
  const words = name
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter((w) => w && !/^(prof|dr|assoc|engr|arc|mr|mrs|ms)\.?$/i.test(w))
  return (words[0]?.[0] ?? "") + (words.length > 1 ? words[words.length - 1][0] : "")
}

/** Card modelled on Princeton Admission's faculty profiles: bordered card, near-square
 * photo, name, title, then an underlined "Read more". */
function StaffCard({ member, context }: { member: StaffPerson; context?: string }) {
  const href = member.slug ? `/staff/${member.slug}` : null

  return (
    <article className="group relative flex h-full flex-col border-2 border-gold bg-white">
      <div className="relative aspect-[15/16] overflow-hidden bg-sand">
        {member.image ? (
          <Image
            src={member.image}
            alt={member.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[48px] font-normal tracking-wide text-navy/40 [font-family:var(--font-milliard)]">
              {initials(member.name)}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col px-6 pb-8 pt-7">
        <h3 className="text-[24px] font-normal leading-[30px] text-dark">{member.name}</h3>
        <p className="mt-1 text-[16px] leading-[26px] text-dark">{member.title}</p>
        {context && <p className="mt-1 text-[14px] leading-[22px] text-gray-500">{context}</p>}
        {href && (
          <Link
            href={href}
            aria-label={`Read more about ${member.name}`}
            className="mt-5 self-start border-b-2 border-gold pb-0.5 text-[16px] font-bold uppercase tracking-wide text-dark transition-colors after:absolute after:inset-0 hover:text-navy"
          >
            Read more
          </Link>
        )}
      </div>
    </article>
  )
}

/** Rows of 3 or fewer get a 3-column grid (bigger cards filling the row), matching how the
 * live site sizes short leadership rows. Larger groups keep the denser 4-column grid. */
function gridColsClass(count: number) {
  if (count <= 3) return "grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
  return "grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
}

/** Staff-only accordion row (Estudiar style): big bold heading, a large thin chevron, and a
 * dark line underneath; no fill. The shared Accordion is left alone. */
function FacultyRow({
  heading,
  count,
  defaultOpen,
  children,
}: {
  heading: string
  count: number
  defaultOpen?: boolean
  children: ReactNode
}) {
  const [open, setOpen] = useState(defaultOpen ?? false)

  return (
    <div className="border-b border-dark">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="group flex w-full items-center justify-between gap-6 py-8 text-left md:py-10"
      >
        <span className="text-[22px] font-bold leading-[30px] text-dark [font-family:var(--font-milliard)] md:text-[28px] md:leading-[36px]">
          {heading}
          <span className="ml-3 align-middle text-[15px] font-normal text-gray-500 [font-family:var(--font-lato)]">{count} staff</span>
        </span>
        <ChevronDown
          aria-hidden
          strokeWidth={1.75}
          className={`h-8 w-8 flex-shrink-0 text-dark transition-transform duration-500 ease-in-out md:h-10 md:w-10 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div
          className={`overflow-hidden transition-[opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${
            open ? "visible opacity-100" : "invisible opacity-0"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

type FlatMatch = { member: StaffPerson; context: string }

function StaffDirectoryClient() {
  const [query, setQuery] = useState("")

  const allMatches = useMemo((): FlatMatch[] => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    const results: FlatMatch[] = []
    for (const faculty of staffFaculties) {
      for (const member of faculty.leadership) {
        if (member.name.toLowerCase().includes(q)) {
          results.push({ member, context: faculty.heading })
        }
      }
      for (const dept of faculty.departments) {
        for (const member of dept.members) {
          if (member.name.toLowerCase().includes(q)) {
            results.push({ member, context: `${faculty.heading} · ${dept.name}` })
          }
        }
      }
    }
    return results
  }, [query])

  const isSearching = query.trim().length > 0

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
      <div className="mb-12 max-w-md">
        <div className="flex items-center gap-2 rounded border border-gray-300 px-4 py-2.5">
          <Search className="h-4 w-4 flex-shrink-0 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for staff by name..."
            className="w-full text-sm text-gray-700 outline-none placeholder:text-gray-400"
          />
        </div>
      </div>

      {isSearching ? (
        allMatches.length === 0 ? (
          <p className="text-center text-base text-gray-500">No staff match your search.</p>
        ) : (
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {allMatches.map(({ member, context }, i) => (
              <Reveal key={`${member.slug ?? member.name}-${context}`} delay={(i % 4) * 80} className="h-full">
                <StaffCard member={member} context={context} />
              </Reveal>
            ))}
          </div>
        )
      ) : (
        <div>
          {staffFaculties.map((faculty, fi) => {
            const total =
              faculty.leadership.length +
              faculty.departments.reduce((sum, d) => sum + d.members.length, 0)
            return (
              <FacultyRow
                key={faculty.heading}
                heading={faculty.heading}
                count={total}
                defaultOpen={fi === 0}
              >
                <div className="pb-14 pt-2">
                  {faculty.leadership.length > 0 && (
                    <div className={gridColsClass(faculty.leadership.length)}>
                      {faculty.leadership.map((member, i) => (
                        <Reveal key={member.slug ?? member.name} delay={(i % 4) * 80} className="h-full">
                          <StaffCard member={member} />
                        </Reveal>
                      ))}
                    </div>
                  )}

                  {faculty.departments.map((dept) => (
                    <div key={dept.name} className="mt-10 first:mt-0">
                      <h3 className="mb-6 border-t border-gray-200 pt-8 text-sm font-bold uppercase tracking-wide text-navy first:border-t-0 first:pt-0">
                        {dept.name}
                      </h3>
                      <div className={gridColsClass(dept.members.length)}>
                        {dept.members.map((member, i) => (
                          <Reveal key={member.slug ?? member.name} delay={(i % 4) * 80} className="h-full">
                            <StaffCard member={member} />
                          </Reveal>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </FacultyRow>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default StaffDirectoryClient
