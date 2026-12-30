"use client"

import { cinzel } from "./ui"

export const TABS = [
  { id: "orders", label: "Orders" },
  { id: "addresses", label: "Addresses" },
  { id: "profile", label: "Profile" },
] as const

export type TabId = (typeof TABS)[number]["id"]

type Props = { active: TabId; onChange: (tab: TabId) => void }

/** Accessible tab bar; scrolls sideways on very narrow phones instead of wrapping. */
export function AccountTabs({ active, onChange }: Props) {
  return (
    <div role="tablist" aria-label="Account sections" className="flex gap-1 overflow-x-auto border-b border-gold/15">
      {TABS.map((tab) => {
        const selected = tab.id === active
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`panel-${tab.id}`}
            onClick={() => onChange(tab.id)}
            className={`${cinzel} -mb-px shrink-0 border-b-2 px-4 py-3 text-[11px] tracking-[0.25em] uppercase transition-colors sm:px-6 ${
              selected ? "border-gold text-gold" : "border-transparent text-bone/45 hover:text-bone"
            }`}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
