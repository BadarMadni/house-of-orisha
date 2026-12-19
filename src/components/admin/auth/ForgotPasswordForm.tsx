"use client"

import { useActionState } from "react"
import { requestPasswordReset, type ResetRequestState } from "@/app/admin/actions/password-reset"
import { AdminInput } from "@/components/admin/ui/AdminInput"
import { AdminButton } from "@/components/admin/ui/AdminButton"
import { AuthLink } from "./AuthLink"
import { AuthNotice } from "./AuthNotice"

const initialState: ResetRequestState = {}

export function ForgotPasswordForm() {
  const [state, formAction, pending] = useActionState(requestPasswordReset, initialState)

  if (state.sent) {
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
    <form action={formAction} className="space-y-5" noValidate>
      <AdminInput
        label="Admin Email"
        name="email"
        type="email"
        autoComplete="username"
        required
        placeholder="you@houseoforisha.com"
      />

      {state.error && <AuthNotice tone="error">{state.error}</AuthNotice>}

      <AdminButton type="submit" loading={pending} className="w-full">
        {pending ? "Sending…" : "Send Reset Link"}
      </AdminButton>

      <div className="text-center">
        <AuthLink href="/admin/login">Back to sign in</AuthLink>
      </div>
    </form>
  )
}
