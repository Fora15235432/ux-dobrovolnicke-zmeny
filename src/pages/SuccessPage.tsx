import { useEffect } from 'react'
import ActionRow from '../components/ActionRow'
import Button from '../components/Button'
import Container from '../components/Container'
import DetailRow from '../components/DetailRow'
import ShiftNotFound from '../components/ShiftNotFound'
import StatusHero from '../components/StatusHero'
import SummaryBox from '../components/SummaryBox'
import { navigate, paths } from '../lib/router'
import { fullTime } from '../lib/shiftUtils'
import { useAppState } from '../state/AppState'

/** O4 / Úspech – "Si prihlásený". */
export default function SuccessPage({ id }: { id: string }) {
  const { shifts, signups } = useAppState()
  const shift = shifts.find((s) => s.id === id)
  const confirmed = signups[id]?.status === 'confirmed'

  useEffect(() => {
    if (shift && !confirmed) navigate(paths.detail(shift.id), { replace: true })
  }, [shift, confirmed])

  if (!shift) return <ShiftNotFound />

  return (
    <Container width="narrow" className="flex flex-col gap-600 pt-1600 pb-2000">
      <StatusHero
        type="success"
        title="Si prihlásený"
        body="Účasť na smene je potvrdená. Príď 10 minút skôr a hlás sa u koordinátora."
      />
      <SummaryBox>
        <DetailRow tile="surface" icon="heartMd" label="Smena" value={shift.title} />
        <DetailRow tile="surface" icon="clockMd" label="Čas" value={fullTime(shift)} />
        <DetailRow tile="surface" icon="mapPinMd" label="Miesto" value={shift.address} />
        <DetailRow
          tile="surface"
          icon="userMd"
          label="Koordinátor"
          value={`${shift.coordinator.name} · ${shift.coordinator.phone}`}
        />
      </SummaryBox>
      <p className="text-center type-body-small text-ink-muted">Potvrdenie sme ti poslali aj na email.</p>
      <ActionRow>
        <Button variant="secondary" href={paths.shifts}>
          Späť na smeny
        </Button>
        <Button href={paths.myShifts}>Moje smeny</Button>
      </ActionRow>
    </Container>
  )
}
