import { cn } from '@/lib/utils'

/**
 * Line-drawn echo of the Ardon arch symbol for dark surfaces (sidebar, login
 * hero) where the raster logo (white background) cannot sit.
 */
export function ArdonMark({
  className,
  tone = 'light',
}: {
  className?: string
  tone?: 'light' | 'dark'
}) {
  const ink = tone === 'light' ? '#e2e8f0' : '#334155'
  const soft = tone === 'light' ? '#94a3b8' : '#94a3b8'

  return (
    <svg viewBox="0 0 96 96" fill="none" className={cn('shrink-0', className)} aria-hidden="true">
      {/* outer arch: grey survey wing + Ardon red wing */}
      <path d="M14 90V54A34 34 0 0 1 48 20" stroke={soft} strokeWidth="8" strokeLinecap="butt" />
      <path d="M48 20A34 34 0 0 1 82 54V90" stroke="#b91c1c" strokeWidth="8" strokeLinecap="butt" />
      {/* middle arch */}
      <path d="M26 90V56A22 22 0 0 1 48 34" stroke={ink} strokeWidth="6" strokeLinecap="butt" />
      <path d="M48 34A22 22 0 0 1 70 56V90" stroke="#b91c1c" strokeWidth="6" strokeLinecap="butt" opacity="0.75" />
      {/* inner arch */}
      <path d="M37 90V60A11 11 0 0 1 48 49A11 11 0 0 1 59 60V90" stroke={soft} strokeWidth="4" strokeLinecap="butt" />
      {/* stepped quadrant blocks at the base */}
      <rect x="46" y="72" width="9" height="9" fill={ink} />
      <rect x="53" y="79" width="9" height="11" fill={ink} />
      <rect x="68" y="74" width="8" height="8" fill="#b91c1c" />
    </svg>
  )
}
