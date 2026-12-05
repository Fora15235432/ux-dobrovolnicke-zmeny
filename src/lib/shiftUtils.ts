/* Pure helper functions for shifts: formatting, availability, overlaps, filters. */
import { DIFFICULTY_INFO, LOCATION_OPTIONS, TIME_OPTIONS, type Filters, type Shift } from '../data/shifts'

export type SignupStatus = 'confirmed' | 'waitlist'
export interface Signup {
  status: SignupStatus
  /** Position in the queue (waitlist only) */
  position?: number
}
export type Signups = Record<string, Signup>

/** Overall state of a shift from the current user's point of view */
export type ShiftState = 'confirmed' | 'waitlist' | 'overlap' | 'full' | 'last' | 'free'

const toMinutes = (time: string) => {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

/** "08:00" -> "8:00" */
const shortTime = (time: string) => time.replace(/^0/, '')

export const timeRange = (shift: Shift) => `${shortTime(shift.start)} – ${shortTime(shift.end)}`

export const dayLabel = (shift: Shift) => (shift.day === 0 ? 'Dnes' : 'Zajtra')

/** "Dnes, 14:00 – 16:00" */
export const fullTime = (shift: Shift) => `${dayLabel(shift)}, ${timeRange(shift)}`

/** Card time: today's shifts show only the time, others also the day */
export const cardTime = (shift: Shift) => (shift.day === 0 ? timeRange(shift) : `${dayLabel(shift)} ${timeRange(shift)}`)

/** Duration such as "2 h" or "1 h 30 min" */
export const duration = (shift: Shift) => {
  const minutes = toMinutes(shift.end) - toMinutes(shift.start)
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m ? `${h} h ${m} min` : `${h} h`
}

export const difficultyLabel = (shift: Shift) => DIFFICULTY_INFO[shift.difficulty].label

export const freeSpots = (shift: Shift) => Math.max(0, shift.capacity - shift.registered)

/** Slovak plural: "1 voľné", "2 voľné", "0 voľných", "5 voľných" */
export const freeSpotsLabel = (count: number) => (count >= 1 && count <= 4 ? `${count} voľné` : `${count} voľných`)

/** "1 smena", "3 smeny", "5 smien" */
export const shiftCountLabel = (count: number) => {
  if (count === 1) return '1 smena'
  if (count >= 2 && count <= 4) return `${count} smeny`
  return `${count} smien`
}

/** Two shifts overlap when they are on the same day and their times intersect. */
export const overlaps = (a: Shift, b: Shift) =>
  a.day === b.day && toMinutes(a.start) < toMinutes(b.end) && toMinutes(b.start) < toMinutes(a.end)

/** The user's confirmed shift that collides with `shift`, if any */
export const findOverlap = (shift: Shift, shifts: Shift[], signups: Signups) =>
  shifts.find((other) => other.id !== shift.id && signups[other.id]?.status === 'confirmed' && overlaps(shift, other))

export const getShiftState = (shift: Shift, shifts: Shift[], signups: Signups): ShiftState => {
  const signup = signups[shift.id]
  if (signup?.status === 'confirmed') return 'confirmed'
  if (signup?.status === 'waitlist') return 'waitlist'
  const free = freeSpots(shift)
  // A full shift stays "Plná" (as in the Figma frames) – joining the waitlist is still allowed
  if (free === 0) return 'full'
  if (findOverlap(shift, shifts, signups)) return 'overlap'
  if (free === 1) return 'last'
  return 'free'
}

/** Applies the Smeny filters to the data */
export const filterShifts = (shifts: Shift[], filters: Filters) => {
  const slot = TIME_OPTIONS.find((o) => o.value === filters.time)
  return shifts.filter((shift) => {
    if (filters.location !== 'all' && shift.area !== filters.location) return false
    if (filters.difficulty !== 'all' && shift.difficulty !== filters.difficulty) return false
    if (slot?.from && slot.to) {
      if (shift.day !== slot.day) return false
      if (toMinutes(shift.start) < toMinutes(slot.from) || toMinutes(shift.end) > toMinutes(slot.to)) return false
    }
    return true
  })
}

/** "3 smeny · Košice · dnes 14:00 – 16:00" */
export const filterSummary = (count: number, filters: Filters) => {
  const location = filters.location === 'all' ? 'všetky lokality' : LOCATION_OPTIONS.find((o) => o.value === filters.location)?.label
  const time = TIME_OPTIONS.find((o) => o.value === filters.time)?.summary
  const parts = [shiftCountLabel(count), location, time]
  if (filters.difficulty !== 'all') parts.push(DIFFICULTY_INFO[filters.difficulty as Shift['difficulty']].label.toLowerCase())
  return parts.join(' · ')
}
