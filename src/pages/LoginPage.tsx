import { useRef, useState, type FormEvent } from 'react'
import AuthCard from '../components/AuthCard'
import AuthLinkRow from '../components/AuthLinkRow'
import Button from '../components/Button'
import Icon from '../components/Icon'
import Input from '../components/Input'
import PageHeading from '../components/PageHeading'
import { navigate, paths } from '../lib/router'
import { invalidFields, validateEmail, validateLoginPassword } from '../lib/validation'
import { useAnnounce } from '../state/Announcer'
import { useAppState } from '../state/AppState'

/** O0 / Prihlásenie – any valid email + password logs in (mock). */
export default function LoginPage() {
  const { login } = useAppState()
  const announce = useAnnounce()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const refs = { email: useRef<HTMLInputElement>(null), password: useRef<HTMLInputElement>(null) }

  const errors = { email: validateEmail(email), password: validateLoginPassword(password) }
  // Errors are shown after the first submit attempt and then update live
  const shown = submitted ? errors : { email: '', password: '' }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    const invalid = invalidFields(errors)
    if (invalid.length) {
      announce(`Prihlásenie sa nepodarilo. ${invalid.map((key) => errors[key]).join(' ')}`, 'assertive')
      refs[invalid[0]].current?.focus()
      return
    }
    login(email.trim())
    announce('Si prihlásený do aplikácie.')
    navigate(paths.shifts)
  }

  return (
    <AuthCard>
      <div className="flex flex-col items-center gap-300 text-center">
        <span className="flex rounded-full bg-surface-subtle p-400">
          <Icon name="heart" size={40} />
        </span>
        <PageHeading>Dobrovoľníci v kríze</PageHeading>
        <p className="type-body text-ink-muted">Koordinácia pomoci počas lokálnej krízy</p>
      </div>

      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-400">
        <Input
          ref={refs.email}
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="jana.novakova@email.sk"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={shown.email}
        />
        <Input
          ref={refs.password}
          label="Heslo"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={shown.password}
        />
        <Button type="submit" fullWidth>
          Prihlásiť sa
        </Button>
      </form>

      <AuthLinkRow question="Nemáš účet?" linkText="Zaregistruj sa" href={paths.register} />
    </AuthCard>
  )
}
