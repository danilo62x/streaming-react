import IconBase from './IconBase'

type Accent = 'brand' | 'success' | 'warning' | 'error'

interface Props {
  title: string
  value: string | number
  icon: string
  accent?: Accent
  hint?: string
}

const ACCENT: Record<Accent, string> = {
  brand: 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400',
  success: 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500',
  warning: 'bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-500',
  error: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500',
}

export default function KpiCard({ title, value, icon, accent = 'brand', hint }: Props) {
  return (
    <div className="surface-card rounded-2xl border p-5">
      <div className="flex items-center justify-between">
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${ACCENT[accent]}`}>
          <IconBase name={icon} size={22} />
        </span>
      </div>
      <p className="mt-4 text-2xl font-bold text-heading">{value}</p>
      <p className="mt-1 text-sm text-muted">{title}</p>
      {hint && <p className="mt-0.5 text-xs text-muted">{hint}</p>}
    </div>
  )
}
