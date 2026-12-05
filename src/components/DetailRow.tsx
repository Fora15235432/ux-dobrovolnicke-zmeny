import Icon, { type IconName } from './Icon'

interface DetailRowProps {
  icon: IconName
  label: string
  value: string
  /** Icon tile color: grey on white pages, white inside grey summary boxes */
  tile?: 'subtle' | 'surface'
}

/** SDS Detail Row: icon tile + small label + strong value. */
export default function DetailRow({ icon, label, value, tile = 'subtle' }: DetailRowProps) {
  return (
    <div className="flex items-center gap-300">
      <span
        className={
          tile === 'subtle'
            ? 'flex size-icon-lg shrink-0 items-center justify-center rounded-200 bg-surface-subtle'
            : 'flex size-icon-lg shrink-0 items-center justify-center rounded-200 bg-surface'
        }
      >
        <Icon name={icon} size={20} />
      </span>
      <p className="flex min-w-0 flex-1 flex-col gap-050">
        <span className="type-body-small text-ink-muted">{label}</span>
        <span className="type-body-strong text-ink">{value}</span>
      </p>
    </div>
  )
}
