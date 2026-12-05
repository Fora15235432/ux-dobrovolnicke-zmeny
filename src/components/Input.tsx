import { useId, type ComponentProps } from 'react'
import { cx } from '../lib/cx'

interface InputProps extends ComponentProps<'input'> {
  label: string
  error?: string
}

/** SDS Input Field: visible label, text input and inline error message. */
export default function Input({ label, error, id, className, ...rest }: InputProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const errorId = `${inputId}-error`

  return (
    <div className={cx('flex flex-col gap-200', className)}>
      <label htmlFor={inputId} className="type-body text-ink">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cx(
          'min-h-tap w-full rounded-200 border bg-surface px-400 py-300 type-single-line text-ink placeholder:text-ink-muted',
          error ? 'border-line-danger' : 'border-line',
        )}
        {...rest}
      />
      {error && (
        <p id={errorId} className="type-body-small text-ink-danger">
          {error}
        </p>
      )}
    </div>
  )
}
