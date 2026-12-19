"use client"

import { useActionState } from "react"
import { loginAction, type LoginState } from "@/app/admin/actions/auth"
import { AdminInput } from "@/components/admin/ui/AdminInput"
import { AdminButton } from "@/components/admin/ui/AdminButton"
import { AuthLink } from "./AuthLink"
import { AuthNotice } from "./AuthNotice"

const initialState: LoginState = {}

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState)

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <AdminInput
        label="Email"
        name="email"
        type="email"
        autoComplete="username"
        required
        placeholder="you@houseoforisha.com"
      />
      <AdminInput
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        placeholder="••••••••"
      />

      {state.error && <AuthNotice tone="error">{state.error}</AuthNotice>}

      <AdminButton type="submit" loading={pending} className="w-full">
        {pending ? "Signing in…" : "Sign In"}
      </AdminButton>

      <div className="text-center">
        <AuthLink href="/admin/forgot-password">Forgot password?</AuthLink>
      </div>
    </form>
  )
}
