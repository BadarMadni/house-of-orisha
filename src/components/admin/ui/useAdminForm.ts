"use client"

import { useState, useTransition, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import type { FormState } from "@/lib/admin/form-state"
import { useToast } from "@/components/admin/toast/ToastProvider"

type Action = (prev: FormState, fd: FormData) => Promise<FormState>

const NETWORK_ERROR = "Could not save — check your connection and try again."

/**
 * Submits an admin form through a server action.
 * - Success: green toast, then navigate to `doneHref`
 * - Failure: red toast + field errors; typed values stay in the form
 *   (manual submit means React never resets the form)
 */
export function useAdminForm(action: Action, doneHref: string) {
  const [state, setState] = useState<FormState>({})
  const [pending, startTransition] = useTransition()
  const router = useRouter()
  const toast = useToast()

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)

    startTransition(async () => {
      let result: FormState
      try {
        result = await action(state, fd)
      } catch {
        result = { error: NETWORK_ERROR }
      }

      if (result.ok) {
        toast.success(result.message ?? "Saved successfully")
        router.push(doneHref)
        return
      }
      setState(result)
      toast.error(result.error ?? "Something went wrong")
    })
  }

  const err = (field: string) => state.fieldErrors?.[field]

  return { state, pending, onSubmit, err }
}
