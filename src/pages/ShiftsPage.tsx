import Button from '../components/Button'
import Container from '../components/Container'
import PageHeading from '../components/PageHeading'
import ShiftCard from '../components/ShiftCard'
import ShiftFilters from '../components/ShiftFilters'
import type { Shift } from '../data/shifts'
import { navigate, paths } from '../lib/router'
import { filterShifts, filterSummary, getShiftState } from '../lib/shiftUtils'
import { useAnnounce } from '../state/Announcer'
import { useAppState } from '../state/AppState'

/** "Máš 1 potvrdenú smenu: …" */
const confirmedSummary = (titles: string[]) => {
  const n = titles.length
  const words = n === 1 ? 'potvrdenú smenu' : n <= 4 ? 'potvrdené smeny' : 'potvrdených smien'
  return `Máš ${n} ${words}: ${titles.join(', ')}`
}

/** O1 / Smeny – list of shifts with working filters. */
export default function ShiftsPage() {
  const { shifts, signups, filters, setFilters, joinWaitlist } = useAppState()
  const announce = useAnnounce()
  const visible = filterShifts(shifts, filters)
  const confirmedTitles = shifts.filter((s) => signups[s.id]?.status === 'confirmed').map((s) => s.title)

  const onWaitlist = (shift: Shift) => {
    joinWaitlist(shift.id)
    announce(`Si v poradí na smenu ${shift.title}. Keď sa uvoľní miesto, pošleme ti upozornenie.`)
    navigate(paths.waitlisted(shift.id))
  }

  return (
    <Container className="flex flex-col gap-600 pt-1000 pb-2000">
      <PageHeading>Smeny</PageHeading>
      <ShiftFilters filters={filters} onChange={setFilters} />

      <div className="flex flex-col gap-100 type-body-small text-ink-muted">
        {/* role=status: the new result count is announced when filters change */}
        <p role="status">{filterSummary(visible.length, filters)}</p>
        {confirmedTitles.length > 0 && <p>{confirmedSummary(confirmedTitles)}</p>}
      </div>

      {visible.length > 0 ? (
        <ul className="grid gap-600 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((shift) => (
            <li key={shift.id}>
              <ShiftCard
                shift={shift}
                state={getShiftState(shift, shifts, signups)}
                signup={signups[shift.id]}
                mode="list"
                onWaitlist={onWaitlist}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-start gap-400 rounded-300 border border-line p-600">
          <p className="type-body text-ink">Pre zvolené filtre nie sú dostupné žiadne smeny.</p>
          <Button variant="outline" onClick={() => setFilters({ location: 'all', time: 'all', difficulty: 'all' })}>
            Zobraziť všetky smeny
          </Button>
        </div>
      )}
    </Container>
  )
}
