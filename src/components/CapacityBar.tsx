import type { Shift } from '../data/shifts'
import { freeSpots, freeSpotsLabel } from '../lib/shiftUtils'

/** Capacity bar: "5 / 6 prihlásených · 1 voľné" with a visual progress track. */
export default function CapacityBar({ shift }: { shift: Shift }) {
  const percent = Math.min(100, Math.round((shift.registered / shift.capacity) * 100))
  return (
    <div className="flex flex-col gap-200">
      <div className="flex flex-wrap items-center justify-between gap-x-400 gap-y-100">
        <p className="type-body-small-strong text-ink">Voľné miesta</p>
        <p className="type-body-small text-ink-muted">
          {shift.registered} / {shift.capacity} prihlásených · {freeSpotsLabel(freeSpots(shift))}
        </p>
      </div>
      <div aria-hidden="true" className="h-200 overflow-hidden rounded-100 bg-surface-neutral">
        <div className="h-full rounded-100 bg-surface-brand" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}
