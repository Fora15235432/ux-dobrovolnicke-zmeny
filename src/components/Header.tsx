import { useEffect, useState } from 'react'
import { cx } from '../lib/cx'
import { paths } from '../lib/router'
import Container from './Container'
import Icon from './Icon'

export type NavKey = 'shifts' | 'myShifts' | null

interface HeaderProps {
  /** Logged-in user's name; when missing only the logo is shown (login / registration) */
  userName?: string
  active: NavKey
}

const NAV_ITEMS = [
  { key: 'shifts' as const, label: 'Smeny', href: paths.shifts },
  { key: 'myShifts' as const, label: 'Moje smeny', href: paths.myShifts },
]

function Logo() {
  return (
    <span className="flex items-center gap-300">
      <span className="flex rounded-full bg-surface-subtle p-200">
        <Icon name="heart" size={24} />
      </span>
      <span className="type-body-strong whitespace-nowrap text-ink">Dobrovoľníci v kríze</span>
    </span>
  )
}

function NavLinks({ active, stacked, onNavigate }: { active: NavKey; stacked?: boolean; onNavigate?: () => void }) {
  return (
    <ul className={stacked ? 'flex flex-col gap-200' : 'flex items-center gap-200'}>
      {NAV_ITEMS.map((item) => {
        const isActive = item.key === active
        return (
          <li key={item.key}>
            <a
              href={`#${item.href}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={onNavigate}
              className={cx(
                'flex min-h-tap items-center rounded-200 border px-300 type-single-line whitespace-nowrap',
                isActive
                  ? 'border-line-strong bg-surface-neutral text-ink'
                  : 'border-transparent text-ink-neutral hover:bg-surface-subtle',
              )}
            >
              {item.label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

function UserBadge({ name }: { name: string }) {
  return (
    <p className="flex items-center gap-200">
      <span className="flex rounded-full bg-surface-subtle p-200">
        <Icon name="user" size={20} />
      </span>
      <span className="sr-only">Prihlásený používateľ: </span>
      <span className="type-body whitespace-nowrap text-ink">{name}</span>
    </p>
  )
}

/** SDS Web Header – full navigation from tablet up, compact menu on mobile. */
export default function Header({ userName, active }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className="border-b border-line bg-surface">
      <Container className="flex h-header items-center justify-between gap-400">
        {userName ? (
          <a href={`#${paths.shifts}`} className="flex min-h-tap items-center rounded-200">
            <Logo />
          </a>
        ) : (
          <Logo />
        )}

        {userName && (
          <>
            {/* Tablet and larger: inline navigation */}
            <div className="hidden items-center gap-800 md:flex">
              <nav aria-label="Hlavná navigácia">
                <NavLinks active={active} />
              </nav>
              <UserBadge name={userName} />
            </div>

            {/* Mobile: compact menu button */}
            <button
              type="button"
              className="flex min-h-tap cursor-pointer items-center rounded-200 border border-line bg-surface px-400 type-single-line text-ink hover:bg-surface-subtle md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? 'Zavrieť' : 'Menu'}
            </button>
          </>
        )}
      </Container>

      {userName && menuOpen && (
        <div id="mobile-menu" className="border-t border-line md:hidden">
          <Container className="flex flex-col gap-400 py-400">
            <nav aria-label="Hlavná navigácia">
              <NavLinks active={active} stacked onNavigate={() => setMenuOpen(false)} />
            </nav>
            <UserBadge name={userName} />
          </Container>
        </div>
      )}
    </header>
  )
}
