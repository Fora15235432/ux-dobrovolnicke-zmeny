import type { ReactNode } from 'react'
import { cx } from '../lib/cx'

const WIDTHS = {
  page: 'max-w-page',
  form: 'max-w-form',
  narrow: 'max-w-narrow',
  auth: 'max-w-auth',
}

interface ContainerProps {
  width?: keyof typeof WIDTHS
  className?: string
  children: ReactNode
}

/** Centered content column with responsive side padding. */
export default function Container({ width = 'page', className, children }: ContainerProps) {
  return <div className={cx('mx-auto box-content px-400 sm:px-600', WIDTHS[width], className)}>{children}</div>
}
