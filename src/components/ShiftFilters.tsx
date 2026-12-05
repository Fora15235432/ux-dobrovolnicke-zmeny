import { DIFFICULTY_OPTIONS, LOCATION_OPTIONS, TIME_OPTIONS, type Filters } from '../data/shifts'
import Select from './Select'

interface ShiftFiltersProps {
  filters: Filters
  onChange: (filters: Filters) => void
}

/** Filters for the Smeny list: location, time and physical difficulty. */
export default function ShiftFilters({ filters, onChange }: ShiftFiltersProps) {
  const set = (key: keyof Filters) => (value: string) => onChange({ ...filters, [key]: value })
  return (
    <form
      role="search"
      aria-label="Filtrovať smeny"
      onSubmit={(e) => e.preventDefault()}
      className="grid gap-300 md:max-w-form md:grid-cols-3"
    >
      <Select label="Lokalita" value={filters.location} options={LOCATION_OPTIONS} onChange={set('location')} />
      <Select label="Čas" value={filters.time} options={TIME_OPTIONS} onChange={set('time')} />
      <Select label="Náročnosť" value={filters.difficulty} options={DIFFICULTY_OPTIONS} onChange={set('difficulty')} />
    </form>
  )
}
