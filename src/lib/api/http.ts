import "server-only"
import { NextResponse } from "next/server"

/**
 * One response shape for every REST endpoint:
 *   success → { data, message? }
 *   failure → { error, fieldErrors? }
 */

const NO_STORE = { "Cache-Control": "no-store" }

export function ok<T>(data: T, init?: { status?: number; message?: string; headers?: HeadersInit }) {
  return NextResponse.json(
    { data, ...(init?.message ? { message: init.message } : {}) },
    { status: init?.status ?? 200, headers: { ...NO_STORE, ...init?.headers } },
  )
}

export function fail(status: number, error: string, fieldErrors?: Record<string, string>) {
  return NextResponse.json({ error, ...(fieldErrors ? { fieldErrors } : {}) }, { status, headers: NO_STORE })
}

/** Public, cacheable GET responses (CDN may serve for a minute, then revalidate). */
export function publicJson<T>(data: T) {
  return NextResponse.json(
    { data },
    { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } },
  )
}

const MAX_BODY_BYTES = 200_000

export class BadRequest extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message)
  }
}

/**
 * Reads a JSON object body. Requiring application/json also blocks
 * classic cross-site HTML form posts (they cannot send this type).
 */
export async function readJson(req: Request): Promise<Record<string, unknown>> {
  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    throw new BadRequest("Content-Type must be application/json", 415)
  }
  const raw = await req.text()
  if (raw.length > MAX_BODY_BYTES) throw new BadRequest("Request body is too large", 413)
  let body: unknown
  try {
    body = JSON.parse(raw || "{}")
  } catch {
    throw new BadRequest("Body is not valid JSON")
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) throw new BadRequest("Body must be a JSON object")
  return body as Record<string, unknown>
}

/**
 * Converts a JSON body into FormData so every endpoint reuses the exact
 * same validation the admin forms have always used.
 *   true → "on" (checkbox), false/null → omitted
 *   string[] → repeated keys, object[] → JSON string (e.g. awards)
 */
export function jsonToFormData(body: Record<string, unknown>): FormData {
  const fd = new FormData()
  for (const [key, value] of Object.entries(body)) {
    if (value === null || value === undefined || value === false) continue
    if (value === true) fd.append(key, "on")
    else if (Array.isArray(value)) {
      if (value.some((v) => v !== null && typeof v === "object")) fd.append(key, JSON.stringify(value))
      else value.forEach((v) => fd.append(key, String(v)))
    } else if (typeof value === "object") fd.append(key, JSON.stringify(value))
    else fd.append(key, String(value))
  }
  return fd
}
