/*
 * Screen reader announcements. Two always-present aria-live regions:
 * "polite" for success/status messages, "assertive" for errors.
 */
import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'

type Politeness = 'polite' | 'assertive'
type Announce = (message: string, politeness?: Politeness) => void

const AnnouncerContext = createContext<Announce>(() => {})

export function AnnouncerProvider({ children }: { children: ReactNode }) {
  const [polite, setPolite] = useState('')
  const [assertive, setAssertive] = useState('')

  const announce = useCallback<Announce>((message, politeness = 'polite') => {
    const set = politeness === 'polite' ? setPolite : setAssertive
    // Clear first so the same message is announced again when repeated.
    set('')
    window.setTimeout(() => set(message), 100)
  }, [])

  return (
    <AnnouncerContext.Provider value={announce}>
      {children}
      <div className="sr-only" aria-live="polite" role="status">
        {polite}
      </div>
      <div className="sr-only" aria-live="assertive" role="alert">
        {assertive}
      </div>
    </AnnouncerContext.Provider>
  )
}

export const useAnnounce = () => useContext(AnnouncerContext)
