import type { Metadata } from "next"
import YearbookClient from "@/components/YearbookClient"

export const metadata: Metadata = {
  alternates: { canonical: "/yearbook" },
  title: "NBS Digital Yearbook",
  description: "Request your copy of the Nile Business School Digital Yearbook, delivered straight to your inbox.",
}

export default function YearbookPage() {
  return <YearbookClient />
}
