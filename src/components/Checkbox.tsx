import { useId } from 'react'
import Icon from './Icon'

interface CheckboxProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
}

/** SDS Checkbox: native checkbox (visually hidden) with the SDS box drawn next to it. */
export default function Checkbox({ label, checked, onChange, disabled }: CheckboxProps) {
  const id = useId()
  return (
    <label
      htmlFor={id}
      className={
        disabled
          ? 'flex min-h-tap cursor-not-allowed items-center gap-300 py-100 text-ink-disabled'
          : 'flex min-h-tap cursor-pointer items-center gap-300 py-100 text-ink'
      }
    >
      <input
        id={id}
        type="checkbox"
        className="peer sr-only"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span
        aria-hidden="true"
        className="flex size-icon-md shrink-0 items-center justify-center rounded-100 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-line-focus"
      >
        {checked ? (
          <Icon name="checkboxChecked" size={20} />
        ) : (
          <span className="size-icon-md rounded-100 border-2 border-line-strong bg-surface" />
        )}
      </span>
      <span className="type-body">{label}</span>
    </label>
  )
}
