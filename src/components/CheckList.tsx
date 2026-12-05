import Icon from './Icon'

/** Section with a heading and a list of items marked by a check icon. */
export default function CheckList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="flex flex-col gap-200">
      <h2 className="type-body-strong text-ink">{title}</h2>
      <ul className="flex flex-col gap-200">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-200 type-body text-ink">
            <Icon name="checkCircleSm" size={16} />
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}
