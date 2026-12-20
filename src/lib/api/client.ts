/**
 * Browser-side REST client used by the admin panel.
 * Every call goes to /api/... and gets back { data } or { error, fieldErrors }.
 */

export type ApiResult<T = unknown> =
  | { ok: true; status: number; data: T; message?: string }
  | { ok: false; status: number; error: string; fieldErrors?: Record<string, string> }

export interface AdminEndpoint {
  method: "POST" | "PUT"
  url: string
}

const NETWORK_ERROR = "Could not reach the server — check your connection and try again."

export async function api<T = unknown>(method: string, url: string, body?: unknown): Promise<ApiResult<T>> {
  let res: Response
  try {
    res = await fetch(url, {
      method,
      credentials: "same-origin",
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    return { ok: false, status: 0, error: NETWORK_ERROR }
  }

  const json = await res.json().catch(() => ({}))
  if (res.ok) return { ok: true, status: res.status, data: json.data as T, message: json.message }
  return {
    ok: false,
    status: res.status,
    error: typeof json.error === "string" ? json.error : `Request failed (${res.status})`,
    fieldErrors: json.fieldErrors,
  }
}

/**
 * Form fields → JSON body.
 *   checkbox "on" → true · repeated names and "...Ids" fields → arrays
 */
export function formToJson(fd: FormData): Record<string, unknown> {
  const body: Record<string, unknown> = {}
  for (const key of new Set(fd.keys())) {
    const values = fd.getAll(key).filter((v): v is string => typeof v === "string")
    if (!values.length) continue // file pickers — files go straight to R2, never in the body
    if (key.endsWith("Ids") || values.length > 1) body[key] = values.filter((v) => v !== "")
    else body[key] = values[0] === "on" ? true : (values[0] ?? "")
  }
  return body
}

/** True when the session has expired and the admin must sign in again. */
export const isSignedOut = (result: ApiResult) => !result.ok && result.status === 401
