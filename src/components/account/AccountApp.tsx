"use client"

import { useCallback, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { api } from "@/lib/api/client"
import type { Profile } from "@/lib/customer/types"
import { AccountDashboard } from "./AccountDashboard"
import { AccountMessage } from "./AccountMessage"
import { PanelSkeleton } from "./PanelSkeleton"
import { SignInPanel } from "./SignInPanel"

type State =
  { kind: "loading" } | { kind: "signedOut" } | { kind: "error"; message: string } | { kind: "ready"; profile: Profile }

/** /account: asks the API who is signed in, then shows sign-in or the dashboard. */
export function AccountApp() {
  const error = useSearchParams().get("error")
  const [state, setState] = useState<State>({ kind: "loading" })
  const signedOut = useCallback(() => setState({ kind: "signedOut" }), [])

  useEffect(() => {
    let active = true
    api<Profile>("GET", "/api/account/profile").then((res) => {
      if (!active) return
      if (res.ok) setState({ kind: "ready", profile: res.data })
      else if (res.status === 401) setState({ kind: "signedOut" })
      else if (res.status === 503)
        setState({ kind: "error", message: "Accounts are not open yet. Please check back soon." })
      else setState({ kind: "error", message: res.error })
    })
    return () => {
      active = false
    }
  }, [])

  if (state.kind === "loading") return <PanelSkeleton rows={3} />
  if (state.kind === "signedOut") return <SignInPanel error={error} />
  if (state.kind === "error") return <AccountMessage>{state.message}</AccountMessage>
  return (
    <AccountDashboard
      profile={state.profile}
      onProfile={(profile) => setState({ kind: "ready", profile })}
      onSignedOut={signedOut}
    />
  )
}
