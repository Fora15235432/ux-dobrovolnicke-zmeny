import type { ReactNode } from 'react'
import { cx } from '../lib/cx'

/** Row of page actions: stacked full-width on mobile, side by side from 640px. */
export default function ActionRow({ align = 'center', children }: { align?: 'center' | 'end'; children: ReactNode }) {
  return (
    <div
      className={cx(
        'flex flex-col gap-300 sm:flex-row [&>*]:w-full sm:[&>*]:w-auto sm:[&>*]:min-w-button',
        align === 'center' ? 'sm:justify-center' : 'sm:justify-end',
      )}
    >
      {children}
    </div>
  )
}
