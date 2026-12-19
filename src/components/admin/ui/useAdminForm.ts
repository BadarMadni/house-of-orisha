"use client"

import { startTransition, useActionState, type FormEvent } from "react"
import type { FormState } from "@/lib/admin/form-state"

type Action = (prev: FormState, fd: FormData) => Promise<FormState>

/**
 * Wraps useActionState but submits manually, so React does NOT reset the
 * form after a validation error — the admin never loses what they typed.
 */
export function useAdminForm(action: Action) {
  const [state, formAction, pending] = useActionState(action, {} as FormState)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    startTransition(() => formAction(fd))
  }

  const err = (field: string) => state.fieldErrors?.[field]

  return { state, pending, onSubmit, err }
}
