"use client"

import { useRouter } from "next/navigation"
import { AdminInput } from "@/components/admin/ui/AdminInput"
import { AdminButton } from "@/components/admin/ui/AdminButton"
import { AuthLink } from "./AuthLink"
import { AuthNotice } from "./AuthNotice"
import { useAuthRequest } from "./useAuthRequest"

/** POST /api/admin/auth/login — the API sets the session cookie. */
export function LoginForm() {
  const router = useRouter()
  // refresh() re-renders the server components with the new session cookie
  const { onSubmit, pending, error } = useAuthRequest("/api/admin/auth/login", () => {
    router.replace("/admin")
    router.refresh()
  })

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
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

      {error && <AuthNotice tone="error">{error}</AuthNotice>}

      <AdminButton type="submit" loading={pending} className="w-full">
        {pending ? "Signing in…" : "Sign In"}
      </AdminButton>

      <div className="text-center">
        <AuthLink href="/admin/forgot-password">Forgot password?</AuthLink>
      </div>
    </form>
  )
}
