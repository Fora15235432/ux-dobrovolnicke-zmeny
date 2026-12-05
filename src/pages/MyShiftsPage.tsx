import Container from '../components/Container'
import PageHeading from '../components/PageHeading'
import ShiftCard from '../components/ShiftCard'
import { useAppState } from '../state/AppState'

/** "1 potvrdená smena", "2 potvrdené smeny", "5 potvrdených smien" */
const confirmedLabel = (n: number) =>
  n === 1 ? '1 potvrdená smena' : n >= 2 && n <= 4 ? `${n} potvrdené smeny` : `${n} potvrdených smien`

/** Moje smeny – confirmed shifts and waitlist entries, or an empty state. */
export default function MyShiftsPage() {
  const { shifts, signups } = useAppState()
  const confirmed = shifts.filter((s) => signups[s.id]?.status === 'confirmed')
  const waiting = shifts.filter((s) => signups[s.id]?.status === 'waitlist')
  const mine = [...confirmed, ...waiting]

  let intro = 'Zatiaľ nemáš žiadnu potvrdenú smenu. Vyber si smenu v záložke Smeny.'
  if (waiting.length > 0) intro = `Potvrdené smeny: ${confirmed.length} · V poradí: ${waiting.length}`
  else if (confirmed.length > 0) intro = confirmedLabel(confirmed.length)

  return (
    <Container className="flex flex-col gap-600 pt-1000 pb-2000">
      <PageHeading>Moje smeny</PageHeading>
      <p className="type-body-small text-ink-muted">{intro}</p>
      {mine.length > 0 && (
        <ul className="grid gap-600 md:grid-cols-2 lg:grid-cols-3">
          {mine.map((shift) => (
            <li key={shift.id}>
              <ShiftCard
                shift={shift}
                state={signups[shift.id].status}
                signup={signups[shift.id]}
                mode="mine"
              />
            </li>
          ))}
        </ul>
      )}
    </Container>
  )
}
