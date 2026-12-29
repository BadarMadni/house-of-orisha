"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api/client"
import type { Address } from "@/lib/customer/types"
import { AccountMessage } from "./AccountMessage"
import { AddressCard } from "./AddressCard"
import { AddressForm } from "./AddressForm"
import { PanelSkeleton } from "./PanelSkeleton"
import { cinzel, outlineButton } from "./ui"

type Props = { onSignedOut: () => void }
type Editing = Address | "new" | null

const addressBody = (a: Address) => {
  const body: Partial<Address> = { ...a, isDefault: true }
  delete body.id
  delete body.formatted
  return body
}

/** Saved addresses: list, add, edit, delete, choose default. */
export function AddressesPanel({ onSignedOut }: Props) {
  const [addresses, setAddresses] = useState<Address[] | null>(null)
  const [editing, setEditing] = useState<Editing>(null)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [confirmId, setConfirmId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    api<Address[]>("GET", "/api/account/addresses").then((res) => {
      if (!active) return
      if (res.ok) setAddresses(res.data)
      else if (res.status === 401) onSignedOut()
      else setError(res.error)
    })
    return () => {
      active = false
    }
  }, [onSignedOut])

  async function run(id: string, method: "PUT" | "DELETE", body?: unknown) {
    setBusyId(id)
    setError(null)
    const res = await api<Address[]>(method, `/api/account/addresses/${encodeURIComponent(id)}`, body)
    setBusyId(null)
    setConfirmId(null)
    if (res.ok) setAddresses(res.data)
    else if (res.status === 401) onSignedOut()
    else setError(res.error)
  }

  function remove(a: Address) {
    if (confirmId !== a.id) return setConfirmId(a.id)
    run(a.id, "DELETE")
  }

  function saved(list: Address[]) {
    setAddresses(list)
    setEditing(null)
  }

  if (!addresses) return error ? <AccountMessage>{error}</AccountMessage> : <PanelSkeleton rows={2} />

  if (editing) {
    return (
      <AddressForm
        address={editing === "new" ? undefined : editing}
        onSaved={saved}
        onCancel={() => setEditing(null)}
        onSignedOut={onSignedOut}
      />
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-bone/45">
          {addresses.length ? "Addresses saved to your account." : "You have no saved addresses yet."}
        </p>
        <button type="button" onClick={() => setEditing("new")} className={outlineButton}>
          Add Address
        </button>
      </div>

      {error && <AccountMessage>{error}</AccountMessage>}

      {addresses.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {addresses.map((a) => (
            <AddressCard
              key={a.id}
              address={a}
              busy={busyId !== null}
              confirming={confirmId === a.id}
              onEdit={() => setEditing(a)}
              onDelete={() => remove(a)}
              onMakeDefault={() => run(a.id, "PUT", addressBody(a))}
            />
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-gold/20 px-6 py-12 text-center">
          <p className={`${cinzel} text-base text-bone/70`}>Save an address for faster checkout</p>
        </div>
      )}
    </div>
  )
}
