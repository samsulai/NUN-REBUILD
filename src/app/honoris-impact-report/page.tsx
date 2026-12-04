import type { Metadata } from "next"
import PdfReportPage from "@/components/PdfReportPage"

export const metadata: Metadata = {
  alternates: { canonical: "/honoris-impact-report" },
  title: "Honoris Impact Report 2025",
  description: "The 2025 impact report from Honoris United Universities, the pan-African network Nile University is part of.",
}

function HonorisImpactReport() {
  return (
    <PdfReportPage
      title="Honoris Impact Report 2025"
      description="The 2025 impact report from Honoris United Universities, the pan-African network Nile University is part of."
      pdfSrc="/honoris-impact-report-2025.pdf"
      reportLabel="Honoris Impact Report 2025"
      fileSize="8 MB"
      about={{
        items: [
          { label: "Network impact", text: "Impact across Honoris United Universities' member institutions." },
          { label: "Outcomes", text: "Student outcomes, research output and community engagement." },
          { label: "Nile's role", text: "Where Nile University fits within this pan-African network." },
        ],
      }}
    />
  )
}

export default HonorisImpactReport
