"use client"

import { useState } from "react"
import type { Profile } from "@/lib/customer/types"
import { AccountTabs, type TabId } from "./AccountTabs"
import { AddressesPanel } from "./AddressesPanel"
import { OrdersPanel } from "./OrdersPanel"
import { ProfilePanel } from "./ProfilePanel"
import { SignOutButton } from "./SignOutButton"
import { cinzel, eyebrow } from "./ui"

type Props = { profile: Profile; onProfile: (p: Profile) => void; onSignedOut: () => void }

/** Signed-in view: greeting, tabs and the active panel. */
export function AccountDashboard({ profile, onProfile, onSignedOut }: Props) {
  const [tab, setTab] = useState<TabId>("orders")
  // displayName falls back to the email, which is already shown below the heading
  const name = profile.firstName || "Friend"

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className={eyebrow}>Welcome back</p>
          <h2 className={`${cinzel} mt-2 truncate text-2xl text-bone sm:text-3xl`}>{name}</h2>
          {profile.email && <p className="mt-1 truncate text-sm text-bone/45">{profile.email}</p>}
        </div>
        <SignOutButton />
      </div>

      <AccountTabs active={tab} onChange={setTab} />

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="pt-6 sm:pt-8">
        {tab === "orders" && <OrdersPanel onSignedOut={onSignedOut} />}
        {tab === "addresses" && <AddressesPanel onSignedOut={onSignedOut} />}
        {tab === "profile" && <ProfilePanel profile={profile} onUpdated={onProfile} onSignedOut={onSignedOut} />}
      </div>
    </div>
  )
}
