import type { Metadata } from "next"
import PdfReportPage from "@/components/PdfReportPage"

export const metadata: Metadata = {
  alternates: { canonical: "/mystique-magazine" },
  title: "Mystique Magazine",
  description: "Nile University of Nigeria's student-run magazine, showcasing campus life, voices, and stories.",
}

function MystiqueMagazine() {
  return (
    <PdfReportPage
      title="Mystique Magazine"
      description="Nile University's student-run magazine, showcasing campus life, voices, and stories."
      pdfSrc="/mystique-magazine.pdf"
      reportLabel="Mystique Magazine, Volume 1, 2024"
      fileSize="5.8 MB"
      about={{
        items: [
          { label: "Features", text: "Student-written features, interviews and campus stories." },
          { label: "Creative work", text: "Photography, art and creative writing from the student body." },
          { label: "Coverage", text: "Events, clubs and campus life throughout the year." },
        ],
      }}
    />
  )
}

export default MystiqueMagazine
