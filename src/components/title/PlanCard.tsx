import { useTranslation } from 'react-i18next'
import type { Plan } from '@/data/types'
import { formatCurrency } from '@/lib/format'
import IconBase from '@/components/ui/IconBase'

interface Props {
  plan: Plan
  onChoose?: (plan: Plan) => void
}

export default function PlanCard({ plan, onChoose }: Props) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language

  const features = [
    { icon: 'monitor', label: t('plans.screens', { count: plan.screens }) },
    { icon: 'tv', label: t('plans.quality', { quality: plan.quality }) },
    { icon: plan.downloads ? 'download' : 'x', label: plan.downloads ? t('plans.downloads') : t('plans.noDownloads'), muted: !plan.downloads },
    { icon: 'film', label: t('plans.featureCatalog') },
  ]

  return (
    <div
      className={`surface-card relative flex flex-col rounded-2xl border p-6 ${
        plan.highlight ? 'border-brand-500 shadow-theme-lg ring-1 ring-brand-500' : ''
      }`}
    >
      {plan.highlight && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">
          {t('plans.popular')}
        </span>
      )}

      <h3 className="text-lg font-bold text-heading">{t(`plans.names.${plan.key}`)}</h3>
      <p className="mt-1 text-sm text-muted">{t(`plans.descriptions.${plan.key}`)}</p>

      <div className="mt-5 flex items-end gap-1">
        <span className="text-3xl font-extrabold text-heading">{formatCurrency(plan.price, lang)}</span>
        <span className="mb-1 text-sm text-muted">{t('plans.perMonth')}</span>
      </div>

      <ul className="mt-6 flex-1 space-y-3">
        {features.map((f, i) => (
          <li key={i} className={`flex items-center gap-2.5 text-sm ${f.muted ? 'text-muted' : 'text-body'}`}>
            <span className={`flex h-5 w-5 items-center justify-center rounded-full ${f.muted ? 'bg-gray-100 text-gray-400 dark:bg-gray-800' : 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'}`}>
              <IconBase name={f.icon} size={12} strokeWidth={2.4} />
            </span>
            {f.label}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => onChoose?.(plan)}
        className={`mt-7 h-11 rounded-lg text-sm font-semibold transition ${
          plan.highlight
            ? 'bg-brand-500 text-white hover:bg-brand-600'
            : 'border border-themed text-body hover:bg-gray-50 dark:hover:bg-gray-800'
        }`}
      >
        {t('plans.choose')}
      </button>
    </div>
  )
}
