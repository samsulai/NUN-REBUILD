import BlockHero from "./BlockHero"
import Reveal from "./Reveal"

// Lecturers teaching; the photos crossfade slowly so the hero stays calm.
const photos = [
  { src: "/faculty-hero-2.jpg", alt: "A Nile University lecturer teaching confidence intervals" },
  { src: "/faculty-hero-3.jpg", alt: "A Nile University lecturer presenting statistical inference" },
  { src: "/faculty-hero-1.jpg", alt: "A Nile University lecturer explaining sampling to a class" },
]

/** Faculty hero plus intro line, shared by /staff and /our-faculty. */
function FacultyHero() {
  return (
    <>
      <BlockHero
        photos={photos}
        eyebrow="Our Faculty"
        title="Teaching That Shapes Careers"
        description="Nile faculty are experienced academics, committed teachers and dedicated mentors."
      />

      <section className="mx-auto max-w-3xl px-6 pt-20 text-center md:pt-28">
        <Reveal>
          <p className="text-[22px] leading-[36px] text-dark md:text-[26px] md:leading-[42px]">
            Across eight faculties and colleges, our lecturers bring research, industry experience,
            and close personal attention into every classroom.
          </p>
        </Reveal>
      </section>
    </>
  )
}

export default FacultyHero
