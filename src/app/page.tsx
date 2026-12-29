import type { Metadata } from "next"
import Hero from "@/components/Hero"
import AboutUniversitySection from "@/components/AboutUniversitySection"
import Programs from "@/components/Programs"
// import CampusLifeFeature from "@/components/CampusLifeFeature"
// import CampusStatement from "@/components/CampusStatement"
import LifeAtNile from "@/components/LifeAtNile"
import Testimonials from "@/components/Testimonials"
import AlumniNetwork from "@/components/AlumniNetwork"
// import Usp from "@/components/Usp"
// import News from "@/components/News"
import FeaturedNews from "@/components/FeaturedNews"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: { absolute: "Nile University of Nigeria" },
  description:
    "Nile University of Nigeria is a leading centre of academic excellence, research and innovation in Abuja, and a member institution of the Honoris United Universities network.",
}

function Home() {
  return (
    <>
      <Hero />
      <AboutUniversitySection />
      <Programs />
      {/* <News /> */}
      <FeaturedNews />
      {/* <CampusLifeFeature /> */}
      {/* <CampusStatement /> */}
      <LifeAtNile />
      <Testimonials />
      <AlumniNetwork />
      {/* <Usp /> */}
    </>
  )
}

export default Home
