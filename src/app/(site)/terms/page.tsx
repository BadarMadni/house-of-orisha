import type { Metadata } from "next"
import { LegalPage } from "@/components/legal/LegalPage"
import { TERMS_OF_USE } from "@/data/legal/terms"

export const metadata: Metadata = {
  title: "Terms of Use | House of Orisha",
  description: "The terms for using the House of Orisha website, its content and the Marketplace.",
}

export default function TermsPage() {
  return <LegalPage doc={TERMS_OF_USE} />
}
