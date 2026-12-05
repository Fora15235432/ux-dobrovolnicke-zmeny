import type { ReactNode } from 'react'

/** Grey box listing the key facts of a shift (confirmation and result screens). */
export default function SummaryBox({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-300 rounded-300 bg-surface-subtle p-400">{children}</div>
}
