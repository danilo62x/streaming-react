import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { plans } from '@/data/mock'
import { useUiStore } from '@/stores/ui'
import { formatCurrency } from '@/lib/format'
import PlanCard from '@/components/title/PlanCard'
import IconBase from '@/components/ui/IconBase'

export default function PlansPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('plans.title'))
  const notify = useUiStore((s) => s.notifySuccess)
  const lang = i18n.language

  const rows: { key: string; render: (p: (typeof plans)[number]) => React.ReactNode }[] = [
    { key: 'plans.featureScreens', render: (p) => p.screens },
    { key: 'plans.featureQuality', render: (p) => p.quality },
    {
      key: 'plans.featureDownloads',
      render: (p) =>
        p.downloads ? <IconBase name="check" size={16} className="mx-auto text-success-500" /> : <span className="text-muted">—</span>,
    },
    { key: 'plans.featureCatalog', render: () => <IconBase name="check" size={16} className="mx-auto text-success-500" /> },
    { key: 'plans.featureCancel', render: () => <IconBase name="check" size={16} className="mx-auto text-success-500" /> },
  ]

  return (
    <div className="min-h-screen pb-20 pt-28" style={{ backgroundColor: 'var(--tx-body-bg)' }}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <header className="text-center">
          <h1 className="text-3xl font-extrabold text-heading sm:text-4xl">{t('plans.title')}</h1>
          <p className="mt-2 text-base text-muted">{t('plans.subtitle')}</p>
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              onChoose={(p) => notify(`${t('plans.choose')}: ${t(`plans.names.${p.key}`)} · ${formatCurrency(p.price, lang)}${t('plans.perMonth')}`)}
            />
          ))}
        </div>

        {/* comparison table */}
        <section className="mt-14">
          <h2 className="mb-4 text-center text-xl font-bold text-heading">{t('plans.compareTitle')}</h2>
          <div className="surface-card overflow-hidden rounded-2xl border">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-themed">
                    <th className="px-5 py-4 text-left font-medium text-muted">{t('plans.feature')}</th>
                    {plans.map((p) => (
                      <th key={p.id} className="px-5 py-4 text-center font-semibold text-heading">
                        {t(`plans.names.${p.key}`)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.key} className="border-b border-themed last:border-0">
                      <td className="px-5 py-3.5 text-body">{t(row.key)}</td>
                      {plans.map((p) => (
                        <td key={p.id} className="px-5 py-3.5 text-center font-medium text-heading">
                          {row.render(p)}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="px-5 py-4 text-body">{t('plans.perMonth')}</td>
                    {plans.map((p) => (
                      <td key={p.id} className="px-5 py-4 text-center font-bold text-brand-600 dark:text-brand-400">
                        {formatCurrency(p.price, lang)}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
