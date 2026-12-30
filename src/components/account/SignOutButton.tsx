import { textButton } from "./ui"

/** Plain form POST — works without JavaScript and is origin-checked on the server. */
export function SignOutButton() {
  return (
    <form action="/account/logout" method="post">
      <button type="submit" className={textButton}>
        Sign Out
      </button>
    </form>
  )
}
