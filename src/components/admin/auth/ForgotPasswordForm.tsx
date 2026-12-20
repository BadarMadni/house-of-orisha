"use client"

import { useState } from "react"
import { AdminInput } from "@/components/admin/ui/AdminInput"
import { AdminButton } from "@/components/admin/ui/AdminButton"
import { AuthLink } from "./AuthLink"
import { AuthNotice } from "./AuthNotice"
import { useAuthRequest } from "./useAuthRequest"

/** POST /api/admin/auth/forgot-password — same answer for any email. */
export function ForgotPasswordForm() {
  const [sent, setSent] = useState(false)
  const { onSubmit, pending, error } = useAuthRequest("/api/admin/auth/forgot-password", () => setSent(true))

  if (sent) {
    return (
      <div className="space-y-5 text-center">
        <AuthNotice tone="success">
          If that email belongs to the admin account, a reset link is on its way. It expires in 30 minutes —
          check your spam folder if you don&apos;t see it.
        </AuthNotice>
        <AuthLink href="/admin/login">Back to sign in</AuthLink>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <AdminInput
        label="Admin Email"
        name="email"
        type="email"
        autoComplete="username"
        required
        placeholder="you@houseoforisha.com"
      />

      {error && <AuthNotice tone="error">{error}</AuthNotice>}

      <AdminButton type="submit" loading={pending} className="w-full">
        {pending ? "Sending…" : "Send Reset Link"}
      </AdminButton>

      <div className="text-center">
        <AuthLink href="/admin/login">Back to sign in</AuthLink>
      </div>
    </form>
  )
}
