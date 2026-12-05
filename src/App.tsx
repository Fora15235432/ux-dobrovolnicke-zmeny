import { useEffect, useRef } from 'react'
import Header, { type NavKey } from './components/Header'
import { cx } from './lib/cx'
import { navigate, paths, useRoute, type Route } from './lib/router'
import ConfirmPage from './pages/ConfirmPage'
import LoginPage from './pages/LoginPage'
import MyShiftsPage from './pages/MyShiftsPage'
import RegisterPage from './pages/RegisterPage'
import ShiftDetailPage from './pages/ShiftDetailPage'
import ShiftsPage from './pages/ShiftsPage'
import SuccessPage from './pages/SuccessPage'
import WaitlistPage from './pages/WaitlistPage'
import { AnnouncerProvider } from './state/Announcer'
import { AppStateProvider, useAppState } from './state/AppState'

const TITLES: Record<Route['name'], string> = {
  login: 'Prihlásenie',
  register: 'Registrácia',
  shifts: 'Smeny',
  myShifts: 'Moje smeny',
  detail: 'Detail smeny',
  confirm: 'Potvrdenie účasti',
  success: 'Si prihlásený',
  waitlisted: 'Si v poradí',
}

function renderPage(route: Route) {
  switch (route.name) {
    case 'myShifts':
      return <MyShiftsPage />
    case 'detail':
      return <ShiftDetailPage id={route.id} />
    case 'confirm':
      return <ConfirmPage id={route.id} />
    case 'success':
      return <SuccessPage id={route.id} />
    case 'waitlisted':
      return <WaitlistPage id={route.id} />
    default:
      return <ShiftsPage />
  }
}

function AppContent() {
  const route = useRoute()
  const { user } = useAppState()
  const isAuthRoute = route.name === 'login' || route.name === 'register'
  const routeKey = JSON.stringify(route)
  const firstRender = useRef(true)

  // Route guards: logged-out users only see auth pages, logged-in users skip them
  useEffect(() => {
    if (!user && !isAuthRoute) navigate(paths.login, { replace: true })
    if (user && isAuthRoute) navigate(paths.shifts, { replace: true })
  }, [user, isAuthRoute])

  // On every page change: update title, scroll up and move focus to the new <h1>
  useEffect(() => {
    document.documentElement.lang = 'sk'
    document.title = `${TITLES[route.name]} – Dobrovoľníci v kríze`
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    window.scrollTo(0, 0)
    document.querySelector<HTMLElement>('[data-page-heading]')?.focus({ preventScroll: true })
  }, [routeKey])

  const active: NavKey = route.name === 'shifts' ? 'shifts' : route.name === 'myShifts' ? 'myShifts' : null
  const showAuth = !user

  return (
    <div className={cx('flex min-h-dvh flex-col', showAuth ? 'bg-surface-subtle' : 'bg-surface')}>
      <button
        type="button"
        onClick={() => document.getElementById('main')?.focus()}
        className="sr-only z-10 rounded-200 bg-surface-brand p-300 type-single-line text-ink-on-brand focus:not-sr-only focus:absolute focus:top-200 focus:left-200"
      >
        Preskočiť na obsah
      </button>
      <Header userName={user?.name} active={active} />
      <main id="main" tabIndex={-1} className="flex-1">
        {showAuth ? route.name === 'register' ? <RegisterPage /> : <LoginPage /> : renderPage(route)}
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AnnouncerProvider>
      <AppStateProvider>
        <AppContent />
      </AppStateProvider>
    </AnnouncerProvider>
  )
}
