import type { Metadata } from "next"
import FacultyHero from "@/components/FacultyHero"
import StaffDirectoryClient from "@/components/StaffDirectoryClient"

export const metadata: Metadata = {
  alternates: { canonical: "/staff" },
  title: "Faculty Staff",
  description: "Meet the faculty leadership and academic staff of Nile University of Nigeria, by faculty and department.",
}

export default function StaffDirectoryPage() {
  return (
    <div>
      <FacultyHero />
      <div className="pb-4" />

      <StaffDirectoryClient />
    </div>
  )
}
