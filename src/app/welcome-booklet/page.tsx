import type { Metadata } from "next"
import PdfReportPage from "@/components/PdfReportPage"

export const metadata: Metadata = {
  alternates: { canonical: "/welcome-booklet" },
  title: "Nile Welcome Booklet",
  description: "Your guide to getting started at Nile University of Nigeria.",
}

function WelcomeBooklet() {
  return (
    <PdfReportPage
      title="Nile Welcome Booklet"
      description="Your guide to getting started at Nile University."
      pdfSrc="/nile-welcome-booklet.pdf"
      reportLabel="Nile Welcome Booklet"
      fileSize="2.9 MB"
      about={{
        items: [
          { label: "Orientation", text: "What to expect during orientation and your first weeks on campus." },
          { label: "Campus map", text: "Key offices and who to contact for what." },
          { label: "Getting started", text: "Guidance on accommodation, ID cards, registration and student services." },
        ],
      }}
    />
  )
}

export default WelcomeBooklet
