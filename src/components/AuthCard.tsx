import type { ReactNode } from 'react'
import Container from './Container'

/** White card on a grey page used by Prihlásenie and Registrácia. */
export default function AuthCard({ children }: { children: ReactNode }) {
  return (
    <Container width="auth" className="py-800 md:py-2000">
      <div className="flex flex-col gap-600 rounded-400 border border-line bg-surface p-600 sm:p-1000">{children}</div>
    </Container>
  )
}
