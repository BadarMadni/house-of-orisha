import { useSyncExternalStore } from "react"

const subscribe = () => () => {}

/** True only after hydration on the client; false during server render. */
export function useIsClient() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}
