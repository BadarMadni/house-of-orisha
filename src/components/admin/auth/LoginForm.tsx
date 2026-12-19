"use client"

import { useActionState } from "react"
import { loginAction, type LoginState } from "@/app/admin/actions/auth"
import { AdminInput } from "@/components/admin/ui/AdminInput"
import { AdminButton } from "@/components/admin/ui/AdminButton"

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

      {state.error && (
        <p role="alert" className="rounded-md border border-crimson/40 bg-crimson/10 px-3 py-2 text-sm text-crimson">
          {state.error}
        </p>
      )}

      <AdminButton type="submit" loading={pending} className="w-full">
        {pending ? "Signing in…" : "Sign In"}
      </AdminButton>
    </form>
  )
}
