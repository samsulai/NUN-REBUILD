import type { Metadata } from "next"
import PdfReportPage from "@/components/PdfReportPage"

export const metadata: Metadata = {
  alternates: { canonical: "/employability-report" },
  title: "Employability Report",
  description:
    "How Nile University graduates fare in the world of work: outcomes, employer partnerships, and the skills that set them apart.",
}

function EmployabilityReport() {
  return (
    <PdfReportPage
      title="Employability Report"
      description="How Nile University graduates fare in the world of work: outcomes, employer partnerships, and the skills that set them apart."
      pdfSrc="/employability-report-2025.pdf"
      reportLabel="Employability Report 2025"
      fileSize="2.5 MB"
      about={{
        items: [
          { label: "Outcomes", text: "Graduate employment outcomes and destinations after leaving Nile University." },
          { label: "Partnerships", text: "Employer partnerships and placement programmes that support career readiness." },
          { label: "Skills", text: "The skills and competencies employers say set Nile graduates apart." },
          { label: "Breakdown", text: "A sector-by-sector look at where Nile graduates are building their careers." },
        ],
      }}
    />
  )
}

export default EmployabilityReport
