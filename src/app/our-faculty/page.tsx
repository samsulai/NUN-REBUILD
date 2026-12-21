import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import FacultyHero from "@/components/FacultyHero"
import Reveal from "@/components/Reveal"
import { staffFaculties, type StaffPerson } from "@/data/staff"

export const metadata: Metadata = {
  alternates: { canonical: "/our-faculty" },
  title: "Our Faculty",
  description:
    "Meet the academic leaders and lecturers who teach, mentor, and research at Nile University of Nigeria.",
}

// Featured profiles, picked by slug so names, titles, and photos stay in sync with the staff directory.
// Photos are the local copies in public/staff (same images as the live site's uploads).
const featured: { slug: string; faculty: string; photo: string }[] = [
  { slug: "prof-bata-mtaku-gali", faculty: "College of Health Sciences", photo: "/staff/prof-bata-mtaku-gali.avif" },
  { slug: "prof-joshua-abah", faculty: "Faculty of Computing", photo: "/staff/prof-joshua-abah.avif" },
  { slug: "dr-mambo", faculty: "Faculty of Engineering", photo: "/staff/dr-mambo.avif" },
  { slug: "professor-oluwafemi-kehinde-akande", faculty: "Faculty of Environmental Sciences", photo: "/staff/professor-oluwafemi-kehinde-akande.jpg" },
  { slug: "assoc-professor-sani-sambo-datsugwai-mohammed", faculty: "Faculty of Science", photo: "/staff/assoc-professor-sani-sambo-datsugwai-mohammed.avif" },
  { slug: "prof-dr-senol-dane", faculty: "College of Health Sciences", photo: "/staff/prof-dr-senol-dane.avif" },
]

const allPeople: StaffPerson[] = staffFaculties.flatMap((f) => [
  ...f.leadership,
  ...f.departments.flatMap((d) => d.members),
])

const profiles = featured
  .map(({ slug, faculty, photo }) => {
    const person = allPeople.find((p) => p.slug === slug)
    return person ? { ...person, image: photo, faculty } : null
  })
  .filter((p) => p !== null)

const faculties = staffFaculties.map((f) => ({
  name: f.heading,
  count: f.leadership.length + f.departments.reduce((n, d) => n + d.members.length, 0),
}))

export default function OurFacultyPage() {
  return (
    <div className="bg-white">
      <FacultyHero />
      <div className="pb-20 md:pb-28" />

      {/* Faculty Profiles */}
      <section>
        <div className="mx-auto max-w-7xl px-6 pb-10 md:px-10">
          <Reveal>
            <h2 className="text-[36px] font-bold leading-tight text-navy md:text-[48px]">
              Faculty Profiles
            </h2>
          </Reveal>
        </div>

        {/* Princeton-style: wide photos edge to edge, text underneath. */}
        <div className="grid gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {profiles.map((p) => (
            <article key={p.slug} className="group">
              <Link href={`/staff/${p.slug}`} className="relative block aspect-[16/9] overflow-hidden bg-sand">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </Link>
              <div className="px-6 pt-8 md:px-10">
                <h3 className="text-[28px] font-normal leading-[34px] text-navy">
                  <Link
                    href={`/staff/${p.slug}`}
                    className="decoration-1 underline-offset-[6px] hover:underline"
                  >
                    {p.name}
                  </Link>
                </h3>
                <p className="mt-4 text-[16px] leading-[26px] text-dark">
                  {/* Avoid "Faculty of X. Dean, Faculty of X." when the title already names it. */}
                  {p.title.includes("Faculty") ? (
                    <span className="font-bold">{p.title}.</span>
                  ) : (
                    <>
                      <span className="font-bold">{p.faculty}.</span> {p.title}.
                    </>
                  )}
                </p>
                <Link
                  href={`/staff/${p.slug}`}
                  className="mt-5 inline-block text-[16px] font-bold uppercase tracking-wide text-navy decoration-2 underline-offset-4 hover:underline"
                  aria-label={`Learn more about ${p.name}`}
                >
                  Learn more
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Faculties */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <Reveal>
            <h2 className="text-[36px] font-bold leading-tight text-navy md:text-[48px]">
              Our Faculties
            </h2>
            <p className="mt-5 text-[17px] leading-[28px] text-dark">
              Browse the full staff directory to find lecturers and heads of department in each
              faculty.
            </p>
          </Reveal>

          <ul className="border-t border-gray-200">
            {faculties.map((f) => (
              <li key={f.name} className="border-b border-gray-200">
                <Link
                  href="/staff"
                  className="group flex items-center justify-between gap-6 py-6 transition-colors"
                >
                  <span className="text-[20px] font-semibold text-navy md:text-[22px]">
                    {f.name}
                  </span>
                  <span className="flex items-center gap-4 text-[15px] text-gray-500">
                    {f.count} staff
                    <ArrowRight
                      aria-hidden
                      className="h-5 w-5 text-navy transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
