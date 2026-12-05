/* SDS icons exported from the Figma file (stored in public/assets). */

const ICONS = {
  heart: 'f3912.svg', // 48 px source, scaled
  heartMd: '45136.svg',
  user: '95a3e.svg', // 48 px source, scaled
  userMd: '5d7cd.svg',
  mapPinSm: '46df7.svg',
  mapPinMd: 'df7c5.svg',
  clockSm: '060e0.svg',
  clockMd: '44fa8.svg',
  usersSm: '444f5.svg',
  chevronDown: '66697.svg',
  arrowLeft: 'd86f4.svg',
  checkCircleSm: 'dd67e.svg',
  checkCircleLg: '3397c.svg',
  alertTriangleLg: 'e9c98.svg',
  info: '1d2bd.svg',
  checkboxChecked: '4eb5c.svg',
} as const

export type IconName = keyof typeof ICONS

interface IconProps {
  name: IconName
  /** Rendered size in px (use the SDS icon sizes 16 / 20 / 24 / 40) */
  size: 16 | 20 | 24 | 40
  className?: string
}

/** Decorative icon – meaning is always also given as text next to it. */
export default function Icon({ name, size, className }: IconProps) {
  return (
    <img
      src={`/assets/${ICONS[name]}`}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={className ?? 'block shrink-0'}
    />
  )
}
