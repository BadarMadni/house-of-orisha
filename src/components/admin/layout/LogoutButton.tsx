"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { LogOut } from "lucide-react"
import { api } from "@/lib/api/client"

/** POST /api/admin/auth/logout, then back to the login screen. */
export function LogoutButton() {
  const [pending, startTransition] = useTransition()
  const router = useRouter()

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          await api("POST", "/api/admin/auth/logout")
          router.replace("/admin/login")
          router.refresh()
        })
      }
      aria-label="Sign out"
      title="Sign out"
      className="flex h-10 w-10 items-center justify-center rounded-md text-bone/50 transition-colors hover:bg-crimson/10 hover:text-crimson disabled:opacity-50"
    >
      <LogOut className="h-4 w-4" />
    </button>
  )
}
