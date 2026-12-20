"use client"

import { useState, useTransition, type FormEvent } from "react"
import { api, formToJson, type ApiResult } from "@/lib/api/client"

type Failure = Extract<ApiResult, { ok: false }>

/**
 * Posts an auth form (login / forgot / reset) to its REST endpoint as JSON.
 * `onSuccess` decides where to go next.
 */
export function useAuthRequest(url: string, onSuccess: (message?: string) => void) {
  const [failure, setFailure] = useState<Failure | null>(null)
  const [pending, startTransition] = useTransition()

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const body = formToJson(new FormData(e.currentTarget))
    startTransition(async () => {
      const result = await api("POST", url, body)
      if (result.ok) {
        setFailure(null)
        onSuccess(result.message)
      } else setFailure(result)
    })
  }

  return { onSubmit, pending, error: failure?.error, fieldErrors: failure?.fieldErrors ?? {} }
}
