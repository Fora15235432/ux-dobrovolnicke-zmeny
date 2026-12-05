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

/** O10 / Si v poradí – confirmation after asking to be notified about a full shift. */
export default function WaitlistPage({ id }: { id: string }) {
  const { shifts, signups } = useAppState()
  const shift = shifts.find((s) => s.id === id)
  const signup = signups[id]
  const waiting = signup?.status === 'waitlist'

  useEffect(() => {
    if (shift && !waiting) navigate(paths.detail(shift.id), { replace: true })
  }, [shift, waiting])

  if (!shift) return <ShiftNotFound />

  return (
    <Container width="narrow" className="flex flex-col gap-600 pt-1600 pb-2000">
      <StatusHero
        type="success"
        title="Si v poradí"
        body={`Smena ${shift.title} je plná. Keď sa uvoľní miesto, pošleme ti upozornenie. Zatiaľ na ňu nie si prihlásený.`}
      />
      <SummaryBox>
        <DetailRow tile="surface" icon="heartMd" label="Smena" value={shift.title} />
        <DetailRow tile="surface" icon="clockMd" label="Čas" value={fullTime(shift)} />
        <DetailRow tile="surface" icon="mapPinMd" label="Miesto" value={shift.address} />
        <DetailRow tile="surface" icon="userMd" label="Poradie" value={`${signup?.position ?? 1}. v poradí`} />
      </SummaryBox>
      <p className="text-center type-body-small text-ink-muted">
        Upozornenie príde emailom a uvidíš ho aj v časti Moje smeny.
      </p>
      <ActionRow>
        <Button variant="secondary" href={paths.shifts}>
          Späť na smeny
        </Button>
        <Button href={paths.myShifts}>Moje smeny</Button>
      </ActionRow>
    </Container>
  )
}
