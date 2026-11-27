import { useTranslation } from 'react-i18next'
import type { ApexOptions } from 'apexcharts'
import { usePageTitle } from '@/hooks/usePageTitle'
import { retentionSeries, deviceShare, viewsSeries } from '@/data/mock'
import ApexChart from '@/components/ui/ApexChart'

export default function AudiencePage() {
  const { t } = useTranslation()
  usePageTitle(t('audience.title'))

  const retentionOptions: ApexOptions = {
    chart: { type: 'line' },
    xaxis: { categories: retentionSeries.map((_, i) => t('audience.minute', { n: i * 10 })) },
    yaxis: { max: 100, labels: { formatter: (v) => `${Math.round(v)}%` } },
    stroke: { curve: 'smooth', width: 3 },
    markers: { size: 4 },
  }
  const retentionData = [{ name: t('audience.retentionTitle'), data: retentionSeries }]

  const hoursOptions: ApexOptions = {
    chart: { type: 'bar' },
    xaxis: { categories: viewsSeries.map((v) => v.label) },
    plotOptions: { bar: { borderRadius: 4, columnWidth: '55%' } },
  }
  const hoursData = [{ name: t('dashboard.hours'), data: viewsSeries.map((v) => v.hours) }]

  const devicesOptions: ApexOptions = {
    labels: deviceShare.map((d) => t(`audience.devices.${d.device}`)),
    legend: { position: 'bottom' },
    plotOptions: { pie: { donut: { size: '62%' } } },
    dataLabels: { enabled: true, formatter: (val) => `${Math.round(Number(val))}%` },
  }
  const devicesData = deviceShare.map((d) => d.value)

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-heading">{t('audience.title')}</h1>
        <p className="mt-1 text-sm text-muted">{t('audience.subtitle')}</p>
      </header>

      <div className="surface-card rounded-2xl border p-5">
        <h3 className="text-base font-semibold text-heading">{t('audience.retentionTitle')}</h3>
        <p className="mb-2 text-sm text-muted">{t('audience.retentionSubtitle')}</p>
        <ApexChart type="line" series={retentionData} options={retentionOptions} height={320} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="surface-card rounded-2xl border p-5 lg:col-span-2">
          <h3 className="text-base font-semibold text-heading">{t('audience.hoursTitle')}</h3>
          <p className="mb-2 text-sm text-muted">{t('audience.hoursSubtitle')}</p>
          <ApexChart type="bar" series={hoursData} options={hoursOptions} height={320} />
        </div>
        <div className="surface-card rounded-2xl border p-5">
          <h3 className="text-base font-semibold text-heading">{t('audience.devicesTitle')}</h3>
          <p className="mb-2 text-sm text-muted">{t('audience.devicesSubtitle')}</p>
          <ApexChart type="donut" series={devicesData} options={devicesOptions} height={320} />
        </div>
      </div>
    </div>
  )
}
