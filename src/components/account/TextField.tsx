import { input, label } from "./ui"

type Props = React.InputHTMLAttributes<HTMLInputElement> & { name: string; label: string; hint?: string }

/** Labelled text input used by the address and profile forms. */
export function TextField({ label: text, hint, name, className = "", ...rest }: Props) {
  return (
    <div className={className}>
      <label htmlFor={`f-${name}`} className={label}>
        {text}
        {rest.required && <span className="text-gold"> *</span>}
      </label>
      <input id={`f-${name}`} name={name} className={input} {...rest} />
      {hint && <p className="mt-1.5 text-xs text-bone/35">{hint}</p>}
    </div>
  )
}
