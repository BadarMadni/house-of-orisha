import "server-only"
import { BadRequest } from "@/lib/api/http"
import type { AddressInput } from "./types"

export const ORDERS_PAGE_SIZE = 10

export const isOrderId = (v: unknown): v is string => typeof v === "string" && /^\d{1,20}$/.test(v)
export const isAddressId = (v: unknown): v is string =>
  typeof v === "string" && v.length <= 200 && /^gid:\/\/shopify\/CustomerAddress\/\d+(\?[\w=&-]+)?$/.test(v)
export const isCursor = (v: unknown): v is string =>
  typeof v === "string" && v.length <= 500 && /^[A-Za-z0-9+/=_-]+$/.test(v)

/** Trims, normalises and length-limits one text field; rejects control characters. */
function text(body: Record<string, unknown>, key: string, max: number, required = false) {
  const raw = body[key]
  if (raw !== undefined && raw !== null && typeof raw !== "string") throw new BadRequest(`${key} must be text`)
  const value = (raw ?? "").normalize("NFC").trim()
  if (required && !value) throw new BadRequest(`${key} is required`)
  if (value.length > max) throw new BadRequest(`${key} is too long`)
  if (/[\u0000-\u001f\u007f<>]/.test(value)) throw new BadRequest(`${key} contains characters that are not allowed`)
  return value
}

export function parseProfile(body: Record<string, unknown>) {
  return { firstName: text(body, "firstName", 60), lastName: text(body, "lastName", 60) }
}

export function parseAddress(body: Record<string, unknown>): AddressInput {
  const countryCode = text(body, "countryCode", 2, true).toUpperCase()
  if (!/^[A-Z]{2}$/.test(countryCode)) throw new BadRequest("Choose a country")
  const zoneCode = text(body, "zoneCode", 10).toUpperCase()
  if (zoneCode && !/^[A-Z0-9-]+$/.test(zoneCode)) throw new BadRequest("State / province code is not valid")
  const phoneNumber = text(body, "phoneNumber", 16).replace(/[\s()-]/g, "")
  if (phoneNumber && !/^\+[1-9]\d{6,14}$/.test(phoneNumber)) {
    throw new BadRequest("Phone must include the country code, e.g. +18325551234")
  }
  return {
    firstName: text(body, "firstName", 60, true),
    lastName: text(body, "lastName", 60, true),
    company: text(body, "company", 80),
    address1: text(body, "address1", 120, true),
    address2: text(body, "address2", 120),
    city: text(body, "city", 60, true),
    zoneCode,
    countryCode,
    zip: text(body, "zip", 20),
    phoneNumber,
    isDefault: body.isDefault === true,
  }
}
