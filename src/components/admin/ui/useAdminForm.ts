"use client"

import { useState, useTransition, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import type { FormState } from "@/lib/admin/form-state"
import { api, formToJson, isSignedOut, type AdminEndpoint } from "@/lib/api/client"
import { useToast } from "@/components/admin/toast/ToastProvider"

/**
 * Submits an admin form to its REST endpoint as JSON.
 * - Success: green toast, then navigate to `doneHref`
 * - Failure: red toast + field errors; typed values stay in the form
 */
export function useAdminForm(endpoint: AdminEndpoint, doneHref: string) {
  const [state, setState] = useState<FormState>({})
  const [pending, startTransition] = useTransition()
  const router = useRouter()
  const toast = useToast()

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const body = formToJson(new FormData(e.currentTarget))

    startTransition(async () => {
      const result = await api(endpoint.method, endpoint.url, body)
      if (result.ok) {
        toast.success(result.message ?? "Saved successfully")
        router.push(doneHref)
        router.refresh()
        return
      }
      if (isSignedOut(result)) router.replace("/admin/login")
      setState({ error: result.error, fieldErrors: result.fieldErrors })
      toast.error(result.error)
    })
  }

  const err = (field: string) => state.fieldErrors?.[field]

  return { state, pending, onSubmit, err }
}
