import PageHeading from './PageHeading'
import Icon from './Icon'

interface StatusHeroProps {
  type: 'success' | 'error'
  title: string
  body: string
}

/** SDS Status Hero: big status icon, page title and explanation. */
export default function StatusHero({ type, title, body }: StatusHeroProps) {
  return (
    <div className="flex flex-col items-center gap-400 text-center">
      <span
        className={
          type === 'success'
            ? 'flex size-status items-center justify-center rounded-full bg-surface-positive-soft'
            : 'flex size-status items-center justify-center rounded-full bg-surface-danger-soft'
        }
      >
        <Icon name={type === 'success' ? 'checkCircleLg' : 'alertTriangleLg'} size={40} />
      </span>
      <PageHeading>{title}</PageHeading>
      <p className="type-body text-ink-muted">{body}</p>
    </div>
  )
}
