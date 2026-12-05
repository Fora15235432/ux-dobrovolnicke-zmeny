import type { ReactNode } from 'react'
import { cx } from '../lib/cx'

/** Page <h1>. Receives focus after navigation so screen readers announce the new page. */
export default function PageHeading({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h1 tabIndex={-1} data-page-heading className={cx('type-heading text-ink', className)}>
      {children}
    </h1>
  )
}
