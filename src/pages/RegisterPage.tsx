import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import AuthCard from '../components/AuthCard'
import AuthLinkRow from '../components/AuthLinkRow'
import Button from '../components/Button'
import Checkbox from '../components/Checkbox'
import Input from '../components/Input'
import PageHeading from '../components/PageHeading'
import { navigate, paths } from '../lib/router'
import { invalidFields, validateEmail, validateName, validateNewPassword, validatePhone } from '../lib/validation'
import { useAnnounce } from '../state/Announcer'
import { useAppState } from '../state/AppState'

type Field = 'name' | 'email' | 'phone' | 'password'

/** O0 / Registrácia – submit stays disabled until the consent checkbox is checked. */
export default function RegisterPage() {
  const { register } = useAppState()
  const announce = useAnnounce()
  const [values, setValues] = useState<Record<Field, string>>({ name: '', email: '', phone: '', password: '' })
  const [consent, setConsent] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const refs = {
    name: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    phone: useRef<HTMLInputElement>(null),
    password: useRef<HTMLInputElement>(null),
  }

  const errors: Record<Field, string> = {
    name: validateName(values.name),
    email: validateEmail(values.email),
    phone: validatePhone(values.phone),
    password: validateNewPassword(values.password),
  }
  const shown = (field: Field) => (submitted ? errors[field] : '')
  const update = (field: Field) => (e: ChangeEvent<HTMLInputElement>) =>
    setValues((prev) => ({ ...prev, [field]: e.target.value }))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!consent) return
    setSubmitted(true)
    const invalid = invalidFields(errors)
    if (invalid.length) {
      announce(`Účet sa nepodarilo vytvoriť. ${invalid.map((key) => errors[key]).join(' ')}`, 'assertive')
      refs[invalid[0]].current?.focus()
      return
    }
    register(values.name.trim(), values.email.trim())
    announce(`Účet bol vytvorený. Vitaj, ${values.name.trim()}.`)
    navigate(paths.shifts)
  }

  return (
    <AuthCard>
      <PageHeading>Registrácia</PageHeading>
      <p className="type-body text-ink-muted">
        Vytvor si účet, aby si sa mohol prihlasovať na smeny a dostávať pokyny od koordinátora.
      </p>

      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-600">
        <Input
          ref={refs.name}
          label="Meno a priezvisko"
          autoComplete="name"
          placeholder="Jana Nováková"
          value={values.name}
          onChange={update('name')}
          error={shown('name')}
        />
        <Input
          ref={refs.email}
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="jana.novakova@email.sk"
          value={values.email}
          onChange={update('email')}
          error={shown('email')}
        />
        <Input
          ref={refs.phone}
          label="Telefón"
          type="tel"
          autoComplete="tel"
          placeholder="+421 905 123 456"
          value={values.phone}
          onChange={update('phone')}
          error={shown('phone')}
        />
        <Input
          ref={refs.password}
          label="Heslo"
          type="password"
          autoComplete="new-password"
          value={values.password}
          onChange={update('password')}
          error={shown('password')}
        />
        <Checkbox label="Súhlasím so spracovaním údajov" checked={consent} onChange={setConsent} />
        <Button type="submit" fullWidth disabled={!consent}>
          Vytvoriť účet
        </Button>
      </form>

      <AuthLinkRow question="Už máš účet?" linkText="Prihlás sa" href={paths.login} />
    </AuthCard>
  )
}
