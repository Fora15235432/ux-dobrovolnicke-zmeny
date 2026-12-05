import { useEffect, useState } from 'react'
import ActionRow from '../components/ActionRow'
import BackLink from '../components/BackLink'
import Button from '../components/Button'
import CheckList from '../components/CheckList'
import Checkbox from '../components/Checkbox'
import Container from '../components/Container'
import DetailRow from '../components/DetailRow'
import Notification from '../components/Notification'
import PageHeading from '../components/PageHeading'
import ShiftNotFound from '../components/ShiftNotFound'
import SummaryBox from '../components/SummaryBox'
import { navigate, paths } from '../lib/router'
import { findOverlap, freeSpots, fullTime } from '../lib/shiftUtils'
import { useAnnounce } from '../state/Announcer'
import { useAppState } from '../state/AppState'

/** O3 / Potvrdenie – "Potvrdiť účasť" stays disabled until the user agrees with the instructions. */
export default function ConfirmPage({ id }: { id: string }) {
  const { shifts, signups, confirmShift } = useAppState()
  const announce = useAnnounce()
  const [agreed, setAgreed] = useState(false)
  const shift = shifts.find((s) => s.id === id)
  const signup = signups[id]
  const isFull = Boolean(shift && freeSpots(shift) === 0)

  // Already confirmed -> success screen; waitlisted or full -> back to the detail
  useEffect(() => {
    if (!shift) return
    if (signup?.status === 'confirmed') navigate(paths.success(shift.id), { replace: true })
    else if (signup || isFull) navigate(paths.detail(shift.id), { replace: true })
  }, [shift, signup, isFull])

  if (!shift) return <ShiftNotFound />
  const overlap = findOverlap(shift, shifts, signups)

  const onConfirm = () => {
    if (confirmShift(shift.id)) {
      announce(`Si prihlásený na smenu ${shift.title}. Účasť na smene je potvrdená.`)
      navigate(paths.success(shift.id))
    } else {
      announce('Prihlásenie sa nepodarilo. Smena je plná alebo sa prekrýva s tvojou smenou.', 'assertive')
    }
  }

  return (
    <Container width="form" className="flex flex-col gap-600 pt-800 pb-2000">
      <BackLink href={paths.detail(shift.id)} />
      <PageHeading>Potvrdenie účasti</PageHeading>

      <SummaryBox>
        <DetailRow tile="surface" icon="heartMd" label="Smena" value={shift.title} />
        <DetailRow tile="surface" icon="clockMd" label="Čas" value={fullTime(shift)} />
        <DetailRow tile="surface" icon="mapPinMd" label="Miesto" value={shift.address} />
      </SummaryBox>

      <CheckList title="Pokyny" items={shift.instructions} />

      <Checkbox label="Súhlasím s pokynmi" checked={agreed} onChange={setAgreed} disabled={Boolean(overlap)} />

      {overlap ? (
        <Notification variant="warning" title="Prekrýva sa s tvojou smenou" role="alert">
          V rovnakom čase máš potvrdenú smenu {overlap.title} ({fullTime(overlap)}). Na dve smeny naraz sa prihlásiť
          nedá.
        </Notification>
      ) : (
        <Notification variant="info" title="Zatiaľ nie si prihlásený">
          Účasť sa potvrdí až tlačidlom „Potvrdiť účasť“.
        </Notification>
      )}

      <ActionRow align="end">
        <Button variant="secondary" href={paths.detail(shift.id)}>
          Upraviť / späť
        </Button>
        <Button disabled={!agreed || Boolean(overlap)} onClick={onConfirm}>
          Potvrdiť účasť
        </Button>
      </ActionRow>
    </Container>
  )
}
