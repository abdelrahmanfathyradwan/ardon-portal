import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { TrendBadge } from '@/components/portal/trend'
import { cn } from '@/lib/utils'

export function KpiCard({
  icon: Icon,
  label,
  value,
  hint,
  delta,
  deltaKind = 'percent',
  footer,
  highlighted = false,
  tone = 'neutral',
}: {
  icon: LucideIcon
  label: string
  value: string
  hint: string
  delta: number | null
  deltaKind?: 'percent' | 'position'
  footer?: ReactNode
  highlighted?: boolean
  tone?: 'neutral' | 'brand' | 'navy'
}) {
  return (
    <article
      className={cn(
        'flex flex-col rounded-2xl border bg-card p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-24px_rgba(15,23,42,0.25)]',
        highlighted ? 'border-brand/25 bg-[linear-gradient(180deg,var(--brand-soft)_0%,var(--card)_55%)]' : 'border-border',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="pt-1 text-sm font-medium text-muted-foreground">{label}</h3>
        <span
          className={cn(
            'inline-flex size-9 shrink-0 items-center justify-center rounded-xl',
            tone === 'brand'
              ? 'bg-brand text-white'
              : tone === 'navy'
                ? 'bg-navy-soft text-navy'
                : 'bg-muted text-foreground',
          )}
        >
          <Icon className="size-4" aria-hidden="true" />
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
        <p
          className={cn(
            'font-display text-[30px] font-semibold leading-none tracking-tight tabular-nums',
            highlighted ? 'text-brand-strong' : 'text-foreground',
          )}
        >
          {value}
        </p>
        <TrendBadge value={delta} kind={deltaKind} />
      </div>

      {footer}

      <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{hint}</p>
    </article>
  )
}
