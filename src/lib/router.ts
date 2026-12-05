/*
 * Minimal hash router (#/smeny, #/smena/a, …) so the browser back button works
 * without any routing library.
 */
import { useEffect, useState } from 'react'

export type Route =
  | { name: 'login' }
  | { name: 'register' }
  | { name: 'shifts' }
  | { name: 'myShifts' }
  | { name: 'detail'; id: string }
  | { name: 'confirm'; id: string }
  | { name: 'success'; id: string }
  | { name: 'waitlisted'; id: string }

export const paths = {
  login: '/prihlasenie',
  register: '/registracia',
  shifts: '/smeny',
  myShifts: '/moje-smeny',
  detail: (id: string) => `/smena/${id}`,
  confirm: (id: string) => `/smena/${id}/potvrdenie`,
  success: (id: string) => `/smena/${id}/prihlaseny`,
  waitlisted: (id: string) => `/smena/${id}/poradie`,
}

export function parseRoute(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  const [first, id, step] = parts
  if (first === 'registracia') return { name: 'register' }
  if (first === 'prihlasenie') return { name: 'login' }
  if (first === 'moje-smeny') return { name: 'myShifts' }
  if (first === 'smena' && id) {
    if (step === 'potvrdenie') return { name: 'confirm', id }
    if (step === 'prihlaseny') return { name: 'success', id }
    if (step === 'poradie') return { name: 'waitlisted', id }
    return { name: 'detail', id }
  }
  return { name: 'shifts' }
}

export function navigate(path: string, { replace = false } = {}) {
  if (replace) window.location.replace(`#${path}`)
  else window.location.hash = path
}

export function useRoute() {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash))
  useEffect(() => {
    const onChange = () => setRoute(parseRoute(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}
