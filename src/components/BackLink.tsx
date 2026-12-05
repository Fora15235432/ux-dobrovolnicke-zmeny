import Icon from './Icon'

/** "Späť" link used at the top of detail and confirmation pages. */
export default function BackLink({ href }: { href: string }) {
  return (
    <a
      href={`#${href}`}
      className="inline-flex min-h-tap items-center gap-200 self-start rounded-200 p-300 type-single-line text-ink-neutral hover:bg-surface-subtle"
    >
      <Icon name="arrowLeft" size={16} />
      Späť
    </a>
  )
}
