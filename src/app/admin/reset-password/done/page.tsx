import type { Metadata } from "next"
import { AuthCard } from "@/components/admin/auth/AuthCard"
import { AuthLink } from "@/components/admin/auth/AuthLink"
import { AuthNotice } from "@/components/admin/auth/AuthNotice"

export const metadata: Metadata = {
  title: "Password Updated | House of Orisha",
  robots: { index: false, follow: false },
}

export default function PasswordUpdatedPage() {
  return (
    <AuthCard title="Password Updated" subtitle="You can now sign in with your new password">
      <div className="space-y-5 text-center">
        <AuthNotice tone="success">
          Your password has been changed. Any other signed-in sessions have been signed out.
        </AuthNotice>
        <AuthLink href="/admin/login">Go to sign in</AuthLink>
      </div>
    </AuthCard>
  )
}
