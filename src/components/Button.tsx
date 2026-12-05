import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cx } from '../lib/cx'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  fullWidth?: boolean
  /** When set (and not disabled) the button is rendered as a navigation link */
  href?: string
  children: ReactNode
}

// SDS button variants
const VARIANTS: Record<Variant, string> = {
  primary: 'border-line-brand bg-surface-brand text-ink-on-brand hover:bg-ink',
  secondary: 'border-line-strong bg-surface-neutral text-ink hover:bg-surface-disabled',
  outline: 'border-line bg-surface text-ink hover:bg-surface-subtle',
  ghost: 'border-transparent bg-transparent text-ink-neutral hover:bg-surface-subtle',
}

const DISABLED = 'cursor-not-allowed border-line-disabled bg-surface-disabled text-ink-disabled'

export default function Button({
  variant = 'primary',
  fullWidth,
  href,
  className,
  disabled,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  const classes = cx(
    'inline-flex min-h-tap items-center justify-center gap-200 rounded-200 border p-300 text-center type-single-line transition-colors',
    disabled ? DISABLED : cx('cursor-pointer', VARIANTS[variant]),
    fullWidth && 'w-full',
    className,
  )

  if (href && !disabled) {
    return (
      <a href={`#${href}`} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} disabled={disabled} {...rest}>
      {children}
    </button>
  )
}
