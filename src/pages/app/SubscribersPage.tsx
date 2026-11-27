import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { ColumnDef } from '@tanstack/react-table'
import { usePageTitle } from '@/hooks/usePageTitle'
import { subscribers as allSubscribers, plans, getPlan } from '@/data/mock'
import type { Subscriber } from '@/data/types'
import { formatDate, formatNumber } from '@/lib/format'
import DataTable from '@/components/ui/DataTable'
import Badge from '@/components/ui/Badge'
import Avatar from '@/components/ui/Avatar'
import IconBase from '@/components/ui/IconBase'

const STATUSES: Subscriber['status'][] = ['active', 'paused', 'cancelled']

export default function SubscribersPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('subscribers.title'))
  const lang = i18n.language

  const [planFilter, setPlanFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const data = useMemo(
    () =>
      allSubscribers.filter(
        (s) => (!planFilter || s.planSlug === planFilter) && (!statusFilter || s.status === statusFilter)
      ),
    [planFilter, statusFilter]
  )

  const columns = useMemo<ColumnDef<Subscriber, any>[]>(
    () => [
      {
        accessorKey: 'name',
        header: t('subscribers.colName'),
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <Avatar src={row.original.avatar} name={row.original.name} size="sm" />
            <div>
              <p className="font-medium text-heading">{row.original.name}</p>
              <p className="text-xs text-muted">{row.original.email}</p>
            </div>
          </div>
        ),
      },
      {
        accessorKey: 'planSlug',
        header: t('subscribers.colPlan'),
        cell: ({ getValue }) => <Badge color="brand">{t(`plans.names.${getPlan(getValue() as string)?.key ?? 'basic'}`)}</Badge>,
      },
      {
        accessorKey: 'status',
        header: t('subscribers.colStatus'),
        cell: ({ getValue }) => {
          const s = getValue() as Subscriber['status']
          return (
            <Badge color={s === 'active' ? 'success' : s === 'paused' ? 'warning' : 'error'} dot>
              {t(`common.${s}`)}
            </Badge>
          )
        },
      },
      {
        accessorKey: 'since',
        header: t('subscribers.colSince'),
        cell: ({ getValue }) => <span className="text-sm text-body">{formatDate(getValue() as string, lang)}</span>,
      },
      {
        accessorKey: 'hoursWatched',
        header: t('subscribers.colHours'),
        cell: ({ getValue }) => <span className="text-sm text-body">{formatNumber(getValue() as number, lang)}h</span>,
      },
    ],
    [t, lang]
  )

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-heading">{t('subscribers.title')}</h1>
        <p className="mt-1 text-sm text-muted">{t('subscribers.subtitle')}</p>
      </header>

      <div className="flex flex-wrap items-center gap-3">
        <FilterSelect
          label={t('subscribers.filterPlan')}
          value={planFilter}
          onChange={setPlanFilter}
          options={[{ value: '', label: t('common.all') }, ...plans.map((p) => ({ value: p.slug, label: t(`plans.names.${p.key}`) }))]}
        />
        <FilterSelect
          label={t('subscribers.filterStatus')}
          value={statusFilter}
          onChange={setStatusFilter}
          options={[{ value: '', label: t('common.all') }, ...STATUSES.map((s) => ({ value: s, label: t(`common.${s}`) }))]}
        />
        <span className="ml-auto text-sm text-muted">{t('subscribers.total', { count: data.length })}</span>
      </div>

      <DataTable columns={columns} data={data} pageSize={10} />
    </div>
  )
}

interface FilterSelectProps {
  label: string
  value: string
  onChange: (v: string) => void
  options: { value: string; label: string }[]
}

function FilterSelect({ label, value, onChange, options }: FilterSelectProps) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="focus-ring h-10 appearance-none rounded-lg border border-themed bg-transparent pl-3 pr-9 text-sm text-body"
        aria-label={label}
      >
        {options.map((o) => (
          <option key={o.value || 'all'} value={o.value}>
            {label}: {o.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted">
        <IconBase name="chevron-down" size={16} />
      </span>
    </div>
  )
}
