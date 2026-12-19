import { Suspense } from "react"
import type { Metadata } from "next"
import { connection } from "next/server"
import { AuthCard } from "@/components/admin/auth/AuthCard"
import { AuthLink } from "@/components/admin/auth/AuthLink"
import { AuthNotice } from "@/components/admin/auth/AuthNotice"
import { ResetPasswordForm } from "@/components/admin/auth/ResetPasswordForm"
import { findAdminByResetToken } from "@/lib/auth/password-reset"

export const metadata: Metadata = {
  title: "Reset Password | House of Orisha",
  robots: { index: false, follow: false },
}

async function ResetContent({ searchParams }: { searchParams: Promise<{ token?: string | string[] }> }) {
  await connection() // token check uses the current time — always render per request
  const { token } = await searchParams
  const value = typeof token === "string" ? token : undefined
  const admin = await findAdminByResetToken(value)

  if (!admin || !value) {
    return (
      <div className="space-y-5 text-center">
        <AuthNotice tone="error">This reset link is invalid or has expired. Links work once, for 30 minutes.</AuthNotice>
        <AuthLink href="/admin/forgot-password">Request a new link</AuthLink>
      </div>
    )
  }
  return <ResetPasswordForm token={value} />
}

export default function ResetPasswordPage({ searchParams }: PageProps<"/admin/reset-password">) {
  return (
    <AuthCard title="Choose a New Password" subtitle="Set a new password for the admin account">
      <Suspense fallback={<div className="h-48 animate-pulse rounded bg-ash/20" />}>
        <ResetContent searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  )
}
