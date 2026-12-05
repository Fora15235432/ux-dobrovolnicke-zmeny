import { paths } from '../lib/router'
import Button from './Button'
import Container from './Container'
import PageHeading from './PageHeading'

/** Shown when a shift id in the URL does not exist. */
export default function ShiftNotFound() {
  return (
    <Container className="flex flex-col items-start gap-400 pt-1000 pb-2000">
      <PageHeading>Smena sa nenašla</PageHeading>
      <p className="type-body text-ink-muted">Táto smena neexistuje alebo bola zrušená.</p>
      <Button variant="outline" href={paths.shifts}>
        Späť na smeny
      </Button>
    </Container>
  )
}
