"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { AdminInput } from "@/components/admin/ui/AdminInput"
import { AdminButton } from "@/components/admin/ui/AdminButton"
import { AuthNotice } from "./AuthNotice"
import { useAuthRequest } from "./useAuthRequest"

/** POST /api/admin/auth/reset-password with the emailed single-use token. */
export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter()
  // Separate page: this one would now show "expired" for the burnt token
  const { onSubmit, pending, error, fieldErrors } = useAuthRequest("/api/admin/auth/reset-password", () =>
    router.replace("/admin/reset-password/done"),
  )

  // Remove the token from the address bar / history once the page has it
  useEffect(() => {
    window.history.replaceState(null, "", "/admin/reset-password")
  }, [])

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <input type="hidden" name="token" value={token} />
      <AdminInput
        label="New Password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        hint="At least 8 characters"
        error={fieldErrors.password}
      />
      <AdminInput
        label="Confirm Password"
        name="confirm"
        type="password"
        autoComplete="new-password"
        required
        error={fieldErrors.confirm}
      />

      {error && <AuthNotice tone="error">{error}</AuthNotice>}

      <AdminButton type="submit" loading={pending} className="w-full">
        {pending ? "Saving…" : "Set New Password"}
      </AdminButton>
    </form>
  )
}
