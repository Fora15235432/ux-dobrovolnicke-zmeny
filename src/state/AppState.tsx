/*
 * Global app state kept in React state only (no backend, no storage):
 * logged-in user, shift capacities, the user's signups and the list filters.
 */
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { DEFAULT_FILTERS, SHIFTS, type Filters, type Shift } from '../data/shifts'
import { findOverlap, freeSpots, type Signups } from '../lib/shiftUtils'

export interface User {
  name: string
  email: string
}

interface AppState {
  user: User | null
  shifts: Shift[]
  signups: Signups
  filters: Filters
  login: (email: string) => void
  register: (name: string, email: string) => void
  setFilters: (filters: Filters) => void
  /** Confirms participation. Returns false if the shift is full or overlaps. */
  confirmShift: (id: string) => boolean
  /** Adds the user to the waitlist of a full shift */
  joinWaitlist: (id: string) => void
  /** Cancels a confirmed signup or leaves the waitlist */
  cancelSignup: (id: string) => void
}

const AppStateContext = createContext<AppState | null>(null)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [shifts, setShifts] = useState<Shift[]>(SHIFTS)
  const [signups, setSignups] = useState<Signups>({})
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS)

  // Mock login: any valid email + password works. The prototype persona is Jana Nováková.
  const login = useCallback((email: string) => setUser({ name: 'Jana Nováková', email }), [])
  const register = useCallback((name: string, email: string) => setUser({ name, email }), [])

  const updateShift = (id: string, change: (shift: Shift) => Shift) =>
    setShifts((prev) => prev.map((s) => (s.id === id ? change(s) : s)))

  const confirmShift = useCallback(
    (id: string) => {
      const shift = shifts.find((s) => s.id === id)
      if (!shift || signups[id] || freeSpots(shift) === 0 || findOverlap(shift, shifts, signups)) return false
      updateShift(id, (s) => ({ ...s, registered: s.registered + 1 }))
      setSignups((prev) => ({ ...prev, [id]: { status: 'confirmed' } }))
      return true
    },
    [shifts, signups],
  )

  const joinWaitlist = useCallback(
    (id: string) => {
      const shift = shifts.find((s) => s.id === id)
      if (!shift || signups[id]) return
      updateShift(id, (s) => ({ ...s, waitlist: s.waitlist + 1 }))
      setSignups((prev) => ({ ...prev, [id]: { status: 'waitlist', position: shift.waitlist + 1 } }))
    },
    [shifts, signups],
  )

  const cancelSignup = useCallback(
    (id: string) => {
      const signup = signups[id]
      if (!signup) return
      updateShift(id, (s) =>
        signup.status === 'confirmed' ? { ...s, registered: s.registered - 1 } : { ...s, waitlist: s.waitlist - 1 },
      )
      setSignups((prev) => {
        const next = { ...prev }
        delete next[id]
        return next
      })
    },
    [signups],
  )

  const value = useMemo(
    () => ({ user, shifts, signups, filters, login, register, setFilters, confirmShift, joinWaitlist, cancelSignup }),
    [user, shifts, signups, filters, login, register, confirmShift, joinWaitlist, cancelSignup],
  )

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export function useAppState() {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider')
  return ctx
}
