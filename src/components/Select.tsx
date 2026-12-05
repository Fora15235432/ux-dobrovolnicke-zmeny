import { useId } from 'react'
import type { Option } from '../data/shifts'
import Icon from './Icon'

interface SelectProps {
  label: string
  value: string
  options: Option[]
  onChange: (value: string) => void
}

/** SDS Select Field built on a native <select> (keyboard + screen reader friendly). */
export default function Select({ label, value, options, onChange }: SelectProps) {
  const id = useId()
  return (
    <div className="flex min-w-0 flex-col gap-200">
      <label htmlFor={id} className="type-body text-ink">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-h-tap w-full cursor-pointer appearance-none rounded-200 border border-line bg-surface py-300 pr-1000 pl-400 type-single-line text-ink"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <Icon name="chevronDown" size={16} className="pointer-events-none absolute top-1/2 right-300 -translate-y-1/2" />
      </div>
    </div>
  )
}
