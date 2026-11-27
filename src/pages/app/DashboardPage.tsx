import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { ApexOptions } from 'apexcharts'
import { usePageTitle } from '@/hooks/usePageTitle'
import { getMetrics, getViewsSeries, getGenreShare, getTopTitles } from '@/data/query'
import { getTitle, getGenre, getPlan, subscribers } from '@/data/mock'
import { formatCompact, formatCurrency, formatNumber } from '@/lib/format'
import KpiCard from '@/components/ui/KpiCard'
import ApexChart from '@/components/ui/ApexChart'
import Badge from '@/components/ui/Badge'
import Avatar from '@/components/ui/Avatar'
import IconBase from '@/components/ui/IconBase'

export default function DashboardPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('dashboard.title'))
  const lang = i18n.language

  const metrics = getMetrics()
  const views = getViewsSeries()
  const share = getGenreShare()
  const top = getTopTitles()

  const recent = useMemo(
    () => [...subscribers].sort((a, b) => +new Date(b.since) - +new Date(a.since)).slice(0, 6),
    []
  )

  const viewsOptions: ApexOptions = {
    chart: { type: 'area', stacked: false },
    xaxis: { categories: views.map((v) => v.label) },
    fill: { type: 'gradient', gradient: { opacityFrom: 0.4, opacityTo: 0.05 } },
    legend: { show: true, position: 'top', horizontalAlign: 'right' },
  }
  const viewsSeries = [
    { name: t('dashboard.views'), data: views.map((v) => v.views) },
    { name: t('dashboard.hours'), data: views.map((v) => v.hours) },
  ]

  const donutOptions: ApexOptions = {
    labels: share.map((s) => t(`genres.${getGenre(s.genre)?.key ?? s.genre}`)),
    legend: { position: 'bottom' },
    dataLabels: { enabled: false },
    plotOptions: { pie: { donut: { size: '68%' } } },
  }
  const donutSeries = share.map((s) => s.views)

  const KPIS = [
    { title: t('dashboard.kpiSubscribers'), value: formatCompact(metrics.subscribers, lang), icon: 'users', accent: 'brand' as const, delta: metrics.subscribersDelta },
    { title: t('dashboard.kpiChurn'), value: `${metrics.churn}%`, icon: 'trending-down', accent: 'warning' as const, delta: metrics.churnDelta },
    { title: t('dashboard.kpiHours'), value: formatCompact(metrics.hoursWatched, lang), icon: 'clock', accent: 'success' as const, delta: metrics.hoursWatchedDelta },
    { title: t('dashboard.kpiMrr'), value: formatCurrency(metrics.mrr, lang), icon: 'dollar', accent: 'brand' as const, delta: metrics.mrrDelta },
  ]

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-heading">{t('dashboard.title')}</h1>
        <p className="mt-1 text-sm text-muted">{t('dashboard.subtitle')}</p>
      </header>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((k) => (
          <div key={k.title} className="surface-card rounded-2xl border p-5">
            <div className="flex items-start justify-between">
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                k.accent === 'brand' ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'
                : k.accent === 'success' ? 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500'
                : 'bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-500'
              }`}>
                <IconBase name={k.icon} size={22} />
              </span>
              <span className={`inline-flex items-center gap-0.5 text-xs font-semibold ${k.delta >= 0 ? 'text-success-600' : 'text-error-600'}`}>
                <IconBase name={k.delta >= 0 ? 'arrow-up' : 'arrow-down'} size={12} />
                {Math.abs(k.delta)}%
              </span>
            </div>
            <p className="mt-4 text-2xl font-bold text-heading">{k.value}</p>
            <p className="mt-1 text-sm text-muted">{k.title}</p>
          </div>
        ))}
      </div>

      {/* charts */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="surface-card rounded-2xl border p-5 lg:col-span-2">
          <h3 className="text-base font-semibold text-heading">{t('dashboard.viewsTitle')}</h3>
          <p className="mb-2 text-sm text-muted">{t('dashboard.viewsSubtitle')}</p>
          <ApexChart type="area" series={viewsSeries} options={viewsOptions} height={320} />
        </div>
        <div className="surface-card rounded-2xl border p-5">
          <h3 className="text-base font-semibold text-heading">{t('dashboard.genreTitle')}</h3>
          <p className="mb-2 text-sm text-muted">{t('dashboard.genreSubtitle')}</p>
          <ApexChart type="donut" series={donutSeries} options={donutOptions} height={320} />
        </div>
      </div>

      {/* top titles + recent subscribers */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="surface-card rounded-2xl border p-5">
          <h3 className="mb-4 text-base font-semibold text-heading">{t('dashboard.topTitles')}</h3>
          <ul className="space-y-3">
            {top.map((tt, i) => {
              const title = getTitle(tt.slug)
              if (!title) return null
              return (
                <li key={tt.slug} className="flex items-center gap-3">
                  <span className="w-5 text-sm font-bold text-muted">{i + 1}</span>
                  <img src={title.poster} alt={title.name} className="h-12 w-9 rounded object-cover" />
                  <div className="min-w-0 flex-1">
                    <Link to={`/titulo/${title.slug}`} className="truncate text-sm font-medium text-heading hover:text-brand-600">
                      {title.name}
                    </Link>
                    <p className="text-xs text-muted">{t('dashboard.viewsLabel', { count: formatNumber(tt.views, lang) })}</p>
                  </div>
                  <Badge color="gray">{title.type === 'series' ? t('common.series') : t('common.movie')}</Badge>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="surface-card rounded-2xl border p-5">
          <h3 className="mb-4 text-base font-semibold text-heading">{t('dashboard.recentSubscribers')}</h3>
          <ul className="space-y-3">
            {recent.map((s) => (
              <li key={s.id} className="flex items-center gap-3">
                <Avatar src={s.avatar} name={s.name} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-heading">{s.name}</p>
                  <p className="truncate text-xs text-muted">{s.email}</p>
                </div>
                <Badge color={s.status === 'active' ? 'success' : s.status === 'paused' ? 'warning' : 'error'} dot>
                  {t(`plans.names.${getPlan(s.planSlug)?.key ?? 'basic'}`)}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
