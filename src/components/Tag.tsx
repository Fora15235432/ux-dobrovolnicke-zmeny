import type { ReactNode } from 'react'
import { cx } from '../lib/cx'

export type TagScheme = 'positive' | 'warning' | 'danger' | 'neutral'

const SCHEMES: Record<TagScheme, string> = {
  positive: 'bg-surface-positive text-ink-positive',
  warning: 'bg-surface-warning text-ink-warning',
  danger: 'bg-surface-danger text-ink-danger',
  neutral: 'bg-surface-subtle text-ink',
}

/** SDS Tag – status is always written as text, color only supports it. */
export default function Tag({ scheme, children }: { scheme: TagScheme; children: ReactNode }) {
  return (
    <span
      className={cx(
        'inline-flex shrink-0 items-center justify-center rounded-200 p-200 whitespace-nowrap type-single-line',
        SCHEMES[scheme],
      )}
    >
      {children}
    </span>
  )
}
