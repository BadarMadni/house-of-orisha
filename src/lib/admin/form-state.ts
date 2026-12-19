import type { ZodError } from "zod"

/** Shape returned by every admin create/update server action. */
export interface FormState {
  /** Set on success — the client shows a toast and navigates. */
  ok?: boolean
  message?: string
  error?: string
  fieldErrors?: Record<string, string>
}

export function fromZodError(err: ZodError): FormState {
  const fieldErrors: Record<string, string> = {}
  for (const issue of err.issues) {
    const key = issue.path.join(".")
    if (!fieldErrors[key]) fieldErrors[key] = issue.message
  }
  return { error: "Please fix the highlighted fields.", fieldErrors }
}

/** Reads a checkbox ("on" when checked, missing when not). */
export function checkbox(fd: FormData, name: string) {
  return fd.get(name) === "on"
}

/** Empty string → undefined, so optional fields store NULL. */
export function optional(fd: FormData, name: string) {
  const v = fd.get(name)
  return typeof v === "string" && v.trim() !== "" ? v.trim() : undefined
}

export function text(fd: FormData, name: string) {
  const v = fd.get(name)
  return typeof v === "string" ? v.trim() : ""
}

export function list(fd: FormData, name: string) {
  return fd.getAll(name).filter((v): v is string => typeof v === "string" && v !== "")
}
