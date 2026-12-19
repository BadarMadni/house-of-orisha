import type { Metadata } from "next"
import { AuthCard } from "@/components/admin/auth/AuthCard"
import { ForgotPasswordForm } from "@/components/admin/auth/ForgotPasswordForm"

export const metadata: Metadata = {
  title: "Forgot Password | House of Orisha",
  robots: { index: false, follow: false },
}

export default function ForgotPasswordPage() {
  return (
    <AuthCard title="Forgot Password" subtitle="We'll email you a link to choose a new one">
      <ForgotPasswordForm />
    </AuthCard>
  )
}
