"use client"

import { useState } from "react"
import { api } from "@/lib/api/client"
import type { Address } from "@/lib/customer/types"
import { AccountMessage } from "./AccountMessage"
import { RegionFields } from "./RegionFields"
import { TextField } from "./TextField"
import { cinzel, primaryButton, textButton } from "./ui"

type Props = {
  address?: Address // edit mode when given
  onSaved: (addresses: Address[]) => void
  onCancel: () => void
  onSignedOut: () => void
}

const toBody = (fd: FormData) => ({
  ...Object.fromEntries([...fd.entries()].map(([k, v]) => [k, String(v)])),
  isDefault: fd.get("isDefault") === "on",
})

/** Add / edit an address. The server validates everything again. */
export function AddressForm({ address, onSaved, onCancel, onSignedOut }: Props) {
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const a = address

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    const url = a ? `/api/account/addresses/${encodeURIComponent(a.id)}` : "/api/account/addresses"
    const res = await api<Address[]>(a ? "PUT" : "POST", url, toBody(new FormData(e.currentTarget)))
    setSaving(false)
    if (res.ok) onSaved(res.data)
    else if (res.status === 401) onSignedOut()
    else setError(res.error)
  }

  return (
    <form onSubmit={submit} className="border border-gold/25 bg-charcoal/60 p-5 sm:p-6" noValidate={false}>
      <p className={`${cinzel} mb-5 text-base text-bone`}>{a ? "Edit Address" : "New Address"}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          name="firstName"
          label="First name"
          defaultValue={a?.firstName}
          required
          maxLength={60}
          autoComplete="given-name"
        />
        <TextField
          name="lastName"
          label="Last name"
          defaultValue={a?.lastName}
          required
          maxLength={60}
          autoComplete="family-name"
        />
        <TextField
          name="company"
          label="Company"
          defaultValue={a?.company}
          maxLength={80}
          autoComplete="organization"
          className="sm:col-span-2"
        />
        <TextField
          name="address1"
          label="Address"
          defaultValue={a?.address1}
          required
          maxLength={120}
          autoComplete="address-line1"
          className="sm:col-span-2"
        />
        <TextField
          name="address2"
          label="Apartment, suite, etc."
          defaultValue={a?.address2}
          maxLength={120}
          autoComplete="address-line2"
          className="sm:col-span-2"
        />
        <TextField
          name="city"
          label="City"
          defaultValue={a?.city}
          required
          maxLength={60}
          autoComplete="address-level2"
        />
        <TextField
          name="zip"
          label="ZIP / Postal code"
          defaultValue={a?.zip}
          maxLength={20}
          autoComplete="postal-code"
        />
        <RegionFields countryCode={a?.countryCode ?? "US"} zoneCode={a?.zoneCode ?? ""} />
        <TextField
          name="phoneNumber"
          label="Phone"
          type="tel"
          defaultValue={a?.phoneNumber}
          maxLength={16}
          placeholder="+18325551234"
          autoComplete="tel"
          hint="Optional. Include the country code."
          className="sm:col-span-2"
        />
      </div>

      <label className="mt-5 flex cursor-pointer items-center gap-3 text-sm text-bone/70">
        <input
          type="checkbox"
          name="isDefault"
          defaultChecked={a?.isDefault}
          disabled={a?.isDefault}
          className="h-4 w-4 accent-[#C9A84C]"
        />
        {a?.isDefault ? "This is your default address" : "Make this my default address"}
      </label>

      {error && (
        <div className="mt-5">
          <AccountMessage>{error}</AccountMessage>
        </div>
      )}

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
        <button type="button" onClick={onCancel} className={`${textButton} py-3`}>
          Cancel
        </button>
        <button type="submit" disabled={saving} className={primaryButton}>
          {saving ? "Saving…" : "Save Address"}
        </button>
      </div>
    </form>
  )
}
