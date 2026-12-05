import { useId } from 'react'
import type { Shift } from '../data/shifts'
import { paths } from '../lib/router'
import {
  cardTime,
  difficultyLabel,
  duration,
  freeSpots,
  freeSpotsLabel,
  type ShiftState,
  type Signup,
} from '../lib/shiftUtils'
import Button from './Button'
import Icon, { type IconName } from './Icon'
import Tag, { type TagScheme } from './Tag'

interface ShiftCardProps {
  shift: Shift
  state: ShiftState
  /** "list" = Smeny page, "mine" = Moje smeny page */
  mode: 'list' | 'mine'
  signup?: Signup
  /** Called when the user asks to be notified about a full shift */
  onWaitlist?: (shift: Shift) => void
}

// Status tag text + color for every state (text is always present, never color only)
const TAGS: Record<ShiftState, { label: string; scheme: TagScheme }> = {
  free: { label: 'Voľné miesta', scheme: 'positive' },
  last: { label: 'Posledné miesto', scheme: 'warning' },
  full: { label: 'Plná', scheme: 'danger' },
  confirmed: { label: 'Si prihlásený', scheme: 'positive' },
  waitlist: { label: 'V poradí', scheme: 'warning' },
  overlap: { label: 'Prekrýva sa', scheme: 'neutral' },
}

const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1)

function MetaItem({ icon, children }: { icon: IconName; children: string }) {
  return (
    <li className="flex items-center gap-150 type-body-small text-ink-muted">
      <Icon name={icon} size={16} />
      {children}
    </li>
  )
}

/** Shift card used on Smeny and Moje smeny. */
export default function ShiftCard({ shift, state, mode, signup, onWaitlist }: ShiftCardProps) {
  const titleId = useId()
  const tag = mode === 'mine' && state === 'confirmed' ? { label: 'Potvrdená', scheme: 'positive' as const } : TAGS[state]

  // Third meta item: capacity, queue position or coordinator
  let capacityText = freeSpotsLabel(freeSpots(shift))
  if (state === 'waitlist') capacityText = `${signup?.position ?? 1}. v poradí`
  else if (state === 'confirmed') capacityText = mode === 'mine' ? shift.coordinator.name : `${shift.registered} / ${shift.capacity}`

  return (
    <article aria-labelledby={titleId} className="flex h-full flex-col gap-300 rounded-300 border border-line bg-surface p-400">
      <div className="flex items-start gap-200">
        <h2 id={titleId} className="min-w-0 flex-1 type-subheading text-ink">
          {shift.title}
        </h2>
        <Tag scheme={tag.scheme}>{tag.label}</Tag>
      </div>

      <ul className="flex flex-wrap gap-x-400 gap-y-100">
        <MetaItem icon="mapPinSm">{shift.place}</MetaItem>
        <MetaItem icon="clockSm">{cardTime(shift)}</MetaItem>
        <MetaItem icon="usersSm">{capacityText}</MetaItem>
      </ul>

      {/* Added after user testing: duration, physical difficulty, what to bring */}
      <div className="flex flex-col gap-050 type-body-small text-ink-muted">
        <p>
          Trvanie {duration(shift)} · {difficultyLabel(shift)}
        </p>
        <p>Vezmi si: {shift.bring.map(lowerFirst).join(', ')}</p>
      </div>

      <div className="mt-auto">
        <CardAction shift={shift} state={state} mode={mode} onWaitlist={onWaitlist} />
      </div>
    </article>
  )
}

function CardAction({ shift, state, mode, onWaitlist }: Omit<ShiftCardProps, 'signup'>) {
  if (mode === 'mine') {
    return (
      <Button variant="outline" fullWidth href={paths.detail(shift.id)}>
        Zobraziť detail
      </Button>
    )
  }
  switch (state) {
    case 'confirmed':
    case 'waitlist':
      return (
        <Button variant="outline" fullWidth href={paths.myShifts}>
          Zobraziť v Moje smeny
        </Button>
      )
    case 'overlap':
      return (
        <Button variant="outline" fullWidth disabled>
          Časovo sa prekrýva s tvojou smenou
        </Button>
      )
    case 'full':
      return (
        <Button variant="outline" fullWidth onClick={() => onWaitlist?.(shift)}>
          Upozorniť ma, keď sa uvoľní
        </Button>
      )
    default:
      return (
        <Button variant="outline" fullWidth href={paths.detail(shift.id)}>
          Zobraziť detail
        </Button>
      )
  }
}
