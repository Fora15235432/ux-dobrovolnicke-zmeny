import { useState } from 'react'
import BackLink from '../components/BackLink'
import Button from '../components/Button'
import CapacityBar from '../components/CapacityBar'
import CheckList from '../components/CheckList'
import Container from '../components/Container'
import DetailRow from '../components/DetailRow'
import Notification from '../components/Notification'
import PageHeading from '../components/PageHeading'
import ShiftNotFound from '../components/ShiftNotFound'
import Tag, { type TagScheme } from '../components/Tag'
import { DIFFICULTY_INFO, type Shift } from '../data/shifts'
import { navigate, paths } from '../lib/router'
import { findOverlap, fullTime, duration, getShiftState, type ShiftState } from '../lib/shiftUtils'
import { useAnnounce } from '../state/Announcer'
import { useAppState } from '../state/AppState'

const TAGS: Record<ShiftState, { label: string; scheme: TagScheme }> = {
  free: { label: 'Voľné miesta', scheme: 'positive' },
  last: { label: 'Posledné voľné miesto', scheme: 'warning' },
  full: { label: 'Plná', scheme: 'danger' },
  confirmed: { label: 'Si prihlásený', scheme: 'positive' },
  waitlist: { label: 'V poradí', scheme: 'warning' },
  overlap: { label: 'Prekrýva sa', scheme: 'neutral' },
}

/** O2 / Detail smeny – content on the left, sign-up side panel on the right. */
export default function ShiftDetailPage({ id }: { id: string }) {
  const { shifts, signups } = useAppState()
  const shift = shifts.find((s) => s.id === id)
  if (!shift) return <ShiftNotFound />

  const state = getShiftState(shift, shifts, signups)
  const difficulty = DIFFICULTY_INFO[shift.difficulty]

  return (
    <Container className="flex flex-col gap-600 pt-800 pb-2000">
      <BackLink href={paths.shifts} />

      <div className="flex flex-col gap-1000 lg:flex-row lg:items-start lg:gap-1600">
        <div className="flex min-w-0 flex-1 flex-col gap-600">
          <div className="flex flex-col items-start gap-200">
            <Tag scheme={TAGS[state].scheme}>{TAGS[state].label}</Tag>
            <PageHeading>{shift.title}</PageHeading>
          </div>

          <div className="flex flex-col gap-300">
            <DetailRow icon="clockMd" label="Čas" value={fullTime(shift)} />
            <DetailRow icon="mapPinMd" label="Miesto" value={shift.address} />
            <DetailRow icon="userMd" label="Koordinátor" value={`${shift.coordinator.name} · ${shift.coordinator.phone}`} />
          </div>

          <section className="flex flex-col gap-200">
            <h2 className="type-body-strong text-ink">Popis</h2>
            <p className="type-body text-ink-muted">{shift.description}</p>
          </section>

          {/* Added after user testing: duration + physical difficulty + what to bring */}
          <section className="flex flex-col gap-200">
            <h2 className="type-body-strong text-ink">Trvanie a náročnosť</h2>
            <p className="type-body text-ink">
              {duration(shift)} · {difficulty.label}
            </p>
            <p className="type-body text-ink-muted">{difficulty.description}</p>
          </section>

          <CheckList title="Požiadavky" items={shift.requirements} />
          <CheckList title="Čo si priniesť" items={shift.bring} />
          <CapacityBar shift={shift} />
        </div>

        <aside
          aria-label="Prihlásenie na smenu"
          className="flex w-full flex-col gap-400 rounded-400 bg-surface-subtle p-600 lg:w-panel lg:shrink-0"
        >
          <SignupPanel shift={shift} state={state} />
        </aside>
      </div>
    </Container>
  )
}

/** Side panel content depends on the shift state from the user's view. */
function SignupPanel({ shift, state }: { shift: Shift; state: ShiftState }) {
  const { shifts, signups, joinWaitlist, cancelSignup } = useAppState()
  const announce = useAnnounce()
  const [notice, setNotice] = useState('')

  const cancel = (message: string) => {
    cancelSignup(shift.id)
    setNotice(message)
    announce(message)
  }

  const heading = (text: string) => <h2 className="type-body-strong text-ink">{text}</h2>
  const helper = (text: string) => <p className="type-body text-ink-muted">{text}</p>
  const noticeBox = notice && <Notification variant="success" title={notice} />

  switch (state) {
    case 'confirmed':
      return (
        <>
          {heading('Si prihlásený')}
          {helper('Účasť na smene je potvrdená. Príď 10 minút skôr a hlás sa u koordinátora.')}
          <Button fullWidth href={paths.myShifts}>
            Moje smeny
          </Button>
          <Button variant="outline" fullWidth onClick={() => cancel(`Odhlásil si sa zo smeny ${shift.title}.`)}>
            Odhlásiť sa zo smeny
          </Button>
        </>
      )
    case 'waitlist':
      return (
        <>
          {heading('Si v poradí')}
          {helper(
            `Si ${signups[shift.id]?.position ?? 1}. v poradí. Keď sa uvoľní miesto, pošleme ti upozornenie. Zatiaľ na smenu nie si prihlásený.`,
          )}
          <Button fullWidth href={paths.myShifts}>
            Moje smeny
          </Button>
          <Button variant="outline" fullWidth onClick={() => cancel(`Už nie si v poradí na smenu ${shift.title}.`)}>
            Odísť z poradia
          </Button>
        </>
      )
    case 'overlap': {
      const other = findOverlap(shift, shifts, signups)!
      return (
        <>
          {heading('Prihlásenie na smenu')}
          <Notification variant="warning" title="Prekrýva sa s tvojou smenou" role="alert">
            V rovnakom čase máš potvrdenú smenu {other.title} ({fullTime(other)}). Na dve smeny naraz sa prihlásiť nedá.
          </Notification>
          <Button fullWidth disabled>
            Časovo sa prekrýva s tvojou smenou
          </Button>
          <Button variant="outline" fullWidth href={paths.myShifts}>
            Zobraziť Moje smeny
          </Button>
        </>
      )
    }
    case 'full':
      return (
        <>
          {noticeBox}
          {heading('Smena je plná')}
          {helper('Všetky miesta sú obsadené. Keď sa niektoré uvoľní, pošleme ti upozornenie.')}
          <Button
            fullWidth
            onClick={() => {
              joinWaitlist(shift.id)
              announce(`Si v poradí na smenu ${shift.title}. Keď sa uvoľní miesto, pošleme ti upozornenie.`)
              navigate(paths.waitlisted(shift.id))
            }}
          >
            Upozorniť ma, keď sa uvoľní
          </Button>
        </>
      )
    default:
      return (
        <>
          {noticeBox}
          {heading('Prihlásenie na smenu')}
          {helper('V ďalšom kroku uvidíš súhrn a pokyny. Účasť sa potvrdí až tlačidlom „Potvrdiť účasť“.')}
          <Button fullWidth href={paths.confirm(shift.id)}>
            Prihlásiť sa
          </Button>
        </>
      )
  }
}
