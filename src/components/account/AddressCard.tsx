"use client"

import type { Address } from "@/lib/customer/types"
import { cinzel, textButton } from "./ui"

type Props = {
  address: Address
  busy: boolean
  confirming: boolean // first Delete click asks for a second one
  onEdit: () => void
  onDelete: () => void
  onMakeDefault: () => void
}

/** One saved address with its actions. */
export function AddressCard({ address, busy, confirming, onEdit, onDelete, onMakeDefault }: Props) {
  return (
    <div
      className={`flex h-full flex-col border bg-charcoal/40 p-5 ${address.isDefault ? "border-gold/40" : "border-gold/15"}`}
    >
      {address.isDefault && (
        <span className={`${cinzel} mb-3 text-[10px] tracking-[0.3em] uppercase text-gold`}>Default</span>
      )}
      <address className="flex-1 space-y-0.5 text-sm not-italic leading-relaxed text-bone/70">
        {address.formatted.map((line, i) => (
          <p key={i} className={i === 0 ? "text-bone" : undefined}>
            {line}
          </p>
        ))}
        {address.phoneNumber && <p className="pt-1 text-bone/45">{address.phoneNumber}</p>}
      </address>

      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-gold/10 pt-4">
        <button type="button" onClick={onEdit} disabled={busy} className={textButton}>
          Edit
        </button>
        {!address.isDefault && (
          <button type="button" onClick={onMakeDefault} disabled={busy} className={textButton}>
            Make Default
          </button>
        )}
        {address.isDefault ? (
          <span className="text-xs text-bone/35">Make another address default to remove this one.</span>
        ) : (
          <button
            type="button"
            onClick={onDelete}
            disabled={busy}
            className={`${textButton} ${confirming ? "!text-red-400" : "hover:!text-red-400"}`}
          >
            {confirming ? "Tap again to delete" : "Delete"}
          </button>
        )}
      </div>
    </div>
  )
}
