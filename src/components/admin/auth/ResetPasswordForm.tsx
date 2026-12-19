"use client"

import { useActionState, useEffect } from "react"
import { resetPassword, type ResetPasswordState } from "@/app/admin/actions/password-reset"
import { AdminInput } from "@/components/admin/ui/AdminInput"
import { AdminButton } from "@/components/admin/ui/AdminButton"
import { AuthNotice } from "./AuthNotice"

const initialState: ResetPasswordState = {}

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, formAction, pending] = useActionState(resetPassword, initialState)

  // Remove the token from the address bar / history once the page has it
  useEffect(() => {
    window.history.replaceState(null, "", "/admin/reset-password")
  }, [])

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <input type="hidden" name="token" value={token} />
      <AdminInput
        label="New Password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        hint="At least 12 characters"
        error={state.fieldErrors?.password}
      />
      <AdminInput
        label="Confirm Password"
        name="confirm"
        type="password"
        autoComplete="new-password"
        required
        error={state.fieldErrors?.confirm}
      />

      {state.error && <AuthNotice tone="error">{state.error}</AuthNotice>}

      <AdminButton type="submit" loading={pending} className="w-full">
        {pending ? "Saving…" : "Set New Password"}
      </AdminButton>
    </form>
  )
}
