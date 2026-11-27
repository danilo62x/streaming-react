import IconBase from '@/components/ui/IconBase'

interface Props {
  label: string
  icon?: string
  active?: boolean
  onClick?: () => void
}

/** Selectable genre / filter chip used in the catalog filter bar. */
export default function GenrePill({ label, icon, active = false, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
        active
          ? 'border-brand-500 bg-brand-500 text-white'
          : 'border-themed text-body hover:border-brand-300 hover:text-brand-600 dark:hover:text-brand-400'
      }`}
    >
      {icon && <IconBase name={icon} size={14} />}
      {label}
    </button>
  )
}
