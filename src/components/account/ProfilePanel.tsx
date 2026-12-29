"use client"

import { useState } from "react"
import { api } from "@/lib/api/client"
import type { Profile } from "@/lib/customer/types"
import { AccountMessage } from "./AccountMessage"
import { TextField } from "./TextField"
import { input, label, primaryButton } from "./ui"

type Props = { profile: Profile; onUpdated: (p: Profile) => void; onSignedOut: () => void }

/** Name editing. The email is the sign-in identity, so it is shown read-only. */
export function ProfilePanel({ profile, onUpdated, onSignedOut }: Props) {
  const [status, setStatus] = useState<{ tone: "error" | "success"; text: string } | null>(null)
  const [saving, setSaving] = useState(false)

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    setSaving(true)
    setStatus(null)
    const res = await api<Profile>("PUT", "/api/account/profile", {
      firstName: String(fd.get("firstName") ?? ""),
      lastName: String(fd.get("lastName") ?? ""),
    })
    setSaving(false)
    if (res.ok) {
      onUpdated(res.data)
      setStatus({ tone: "success", text: res.message ?? "Saved." })
    } else if (res.status === 401) onSignedOut()
    else setStatus({ tone: "error", text: res.error })
  }

  return (
    <form onSubmit={submit} className="max-w-2xl border border-gold/15 bg-charcoal/40 p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          name="firstName"
          label="First name"
          defaultValue={profile.firstName}
          maxLength={60}
          autoComplete="given-name"
        />
        <TextField
          name="lastName"
          label="Last name"
          defaultValue={profile.lastName}
          maxLength={60}
          autoComplete="family-name"
        />
        <div className="sm:col-span-2">
          <label htmlFor="f-email" className={label}>
            Email
          </label>
          <input id="f-email" value={profile.email} readOnly className={`${input} cursor-not-allowed text-bone/50`} />
          <p className="mt-1.5 text-xs text-bone/35">
            You sign in with this email using a one-time code. To change it, please contact us.
          </p>
        </div>
      </div>

      {status && (
        <div className="mt-5">
          <AccountMessage tone={status.tone}>{status.text}</AccountMessage>
        </div>
      )}

      <div className="mt-6 flex justify-end">
        <button type="submit" disabled={saving} className={`${primaryButton} w-full sm:w-auto`}>
          {saving ? "Saving…" : "Save Changes"}
        </button>
      </div>
    </form>
  )
}
