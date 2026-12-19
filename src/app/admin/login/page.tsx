import type { Metadata } from "next"
import { AuthCard } from "@/components/admin/auth/AuthCard"
import { LoginForm } from "@/components/admin/auth/LoginForm"

export const metadata: Metadata = {
  title: "Admin Login | House of Orisha",
  robots: { index: false, follow: false },
}

export default function AdminLoginPage() {
  return (
    <AuthCard title="Admin Portal" subtitle="Sign in to manage House of Orisha">
      <LoginForm />
    </AuthCard>
  )
}
