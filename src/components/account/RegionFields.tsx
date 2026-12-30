"use client"

import { useMemo, useState } from "react"
import { COUNTRY_CODES, NEEDS_ZONE, US_STATES, countryName } from "@/data/countries"
import { TextField } from "./TextField"
import { input, label } from "./ui"

type Props = { countryCode: string; zoneCode: string }

/** Country dropdown + state (US) or region code (elsewhere). */
export function RegionFields({ countryCode, zoneCode }: Props) {
  const [country, setCountry] = useState(countryCode || "US")
  const options = useMemo(
    () =>
      [...new Set([country, ...COUNTRY_CODES])]
        .map((c) => [c, countryName(c)] as const)
        .sort((a, b) => a[1].localeCompare(b[1])),
    [country],
  )
  const zoneRequired = NEEDS_ZONE.has(country)

  return (
    <>
      <div>
        <label htmlFor="f-countryCode" className={label}>
          Country <span className="text-gold">*</span>
        </label>
        <select
          id="f-countryCode"
          name="countryCode"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className={input}
          required
        >
          {options.map(([code, name]) => (
            <option key={code} value={code} className="bg-obsidian">
              {name}
            </option>
          ))}
        </select>
      </div>

      {country === "US" ? (
        <div>
          <label htmlFor="f-zoneCode" className={label}>
            State <span className="text-gold">*</span>
          </label>
          <select id="f-zoneCode" name="zoneCode" defaultValue={zoneCode} className={input} required>
            <option value="" className="bg-obsidian">
              Choose a state
            </option>
            {US_STATES.map(([code, name]) => (
              <option key={code} value={code} className="bg-obsidian">
                {name}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <TextField
          key={country}
          name="zoneCode"
          label="State / Province"
          defaultValue={country === countryCode ? zoneCode : ""}
          required={zoneRequired}
          maxLength={10}
          hint={zoneRequired ? "Short code, e.g. ON or LA" : "Leave empty if not used"}
        />
      )}
    </>
  )
}
