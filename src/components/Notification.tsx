import type { ReactNode } from 'react'
import { cx } from '../lib/cx'
import Icon, { type IconName } from './Icon'

type Variant = 'info' | 'warning' | 'success' | 'danger'

const VARIANTS: Record<Variant, { box: string; icon: IconName }> = {
  info: { box: 'border-line-strong bg-surface', icon: 'info' },
  warning: { box: 'border-line-warning bg-surface-warning', icon: 'alertTriangleLg' },
  success: { box: 'border-line-positive bg-surface-positive-soft', icon: 'checkCircleLg' },
  danger: { box: 'border-line-danger bg-surface-danger-soft', icon: 'alertTriangleLg' },
}

interface NotificationProps {
  variant?: Variant
  title: string
  children?: ReactNode
  /** "alert" for warnings/errors that appear in response to an action */
  role?: 'alert' | 'status'
}

/** SDS Notification (inline message with icon, title and body). */
export default function Notification({ variant = 'info', title, children, role }: NotificationProps) {
  const v = VARIANTS[variant]
  return (
    <div role={role} className={cx('flex items-start gap-300 rounded-200 border p-400', v.box)}>
      <Icon name={v.icon} size={20} />
      <div className="flex min-w-0 flex-1 flex-col gap-100 text-ink">
        <p className="type-body-strong">{title}</p>
        {children && <div className="type-body">{children}</div>}
      </div>
    </div>
  )
}
