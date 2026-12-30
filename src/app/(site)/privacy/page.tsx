import type { Metadata } from "next"
import { LegalPage } from "@/components/legal/LegalPage"
import { PRIVACY_POLICY } from "@/data/legal/privacy"

export const metadata: Metadata = {
  title: "Privacy Policy | House of Orisha",
  description: "How House of Orisha collects, uses and protects your information.",
}

export default function PrivacyPage() {
  return <LegalPage doc={PRIVACY_POLICY} />
}
