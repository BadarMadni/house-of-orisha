import { AccountMessage } from "./AccountMessage"
import { cinzel, outlineButton, primaryButton } from "./ui"

const ERRORS: Record<string, string> = {
  cancelled: "Sign-in was cancelled. You can try again whenever you are ready.",
  expired: "That sign-in link has expired. Please try again.",
  login: "We couldn't sign you in. Please try again.",
  unavailable: "Accounts are unavailable right now. Please try again shortly.",
}

const PERKS = ["Track every order and shipment", "Save addresses for faster checkout", "Keep your details up to date"]

/** Shown to signed-out visitors. Login and sign-up both happen on Shopify's secure page. */
export function SignInPanel({ error, returnTo }: { error?: string | null; returnTo?: string }) {
  const href = returnTo ? `/account/login?returnTo=${encodeURIComponent(returnTo)}` : "/account/login"
  const message = error ? (ERRORS[error] ?? ERRORS.login) : null

  return (
    <div className="mx-auto max-w-lg border border-gold/15 bg-charcoal/50 px-6 py-10 text-center sm:px-10 sm:py-14">
      <div className="mx-auto mb-6 h-2 w-2 rotate-45 border border-gold/40 bg-gold/10" />
      <h2 className={`${cinzel} text-2xl text-bone sm:text-3xl`}>Enter the House</h2>
      <p className="mt-3 text-sm leading-relaxed text-bone/50">
        Sign in or create your account with just your email — we&apos;ll send you a one-time code. No password needed.
      </p>

      {message && (
        <div className="mt-6 text-left">
          <AccountMessage>{message}</AccountMessage>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <a href={href} className={primaryButton}>
          Log In
        </a>
        <a href={href} className={outlineButton}>
          Create Account
        </a>
      </div>

      <ul className="mt-10 space-y-2 border-t border-gold/10 pt-6 text-left text-sm text-bone/45">
        {PERKS.map((perk) => (
          <li key={perk} className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold/60" />
            {perk}
          </li>
        ))}
      </ul>
    </div>
  )
}
