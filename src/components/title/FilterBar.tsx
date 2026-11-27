import { useTranslation } from 'react-i18next'
import { genres } from '@/data/mock'
import type { SortKey } from '@/data/types'
import GenrePill from './GenrePill'
import IconBase from '@/components/ui/IconBase'

interface Props {
  genre: string
  type: string
  sort: SortKey
  onGenre: (slug: string) => void
  onType: (type: string) => void
  onSort: (sort: SortKey) => void
  onClear: () => void
  hasActive: boolean
}

const SORTS: SortKey[] = ['relevance', 'newest', 'rating', 'name']
const TYPES = ['', 'movie', 'series']

export default function FilterBar({ genre, type, sort, onGenre, onType, onSort, onClear, hasActive }: Props) {
  const { t } = useTranslation()

  return (
    <div className="space-y-4">
      {/* genres */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        <GenrePill label={t('common.all')} active={genre === ''} onClick={() => onGenre('')} />
        {genres.map((g) => (
          <GenrePill
            key={g.slug}
            label={t(`genres.${g.key}`)}
            icon={g.icon}
            active={genre === g.slug}
            onClick={() => onGenre(g.slug)}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {/* type segmented control */}
        <div className="inline-flex rounded-lg border border-themed p-0.5">
          {TYPES.map((ty) => (
            <button
              key={ty || 'all'}
              type="button"
              onClick={() => onType(ty)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                type === ty ? 'bg-brand-500 text-white' : 'text-muted hover:text-body'
              }`}
            >
              {ty === '' ? t('common.all') : ty === 'movie' ? t('common.movies') : t('common.seriesPlural')}
            </button>
          ))}
        </div>

        {/* sort */}
        <div className="relative">
          <select
            value={sort}
            onChange={(e) => onSort(e.target.value as SortKey)}
            className="focus-ring h-10 appearance-none rounded-lg border border-themed bg-transparent pl-3 pr-9 text-sm text-body"
          >
            {SORTS.map((s) => (
              <option key={s} value={s}>
                {t(`browse.sort.${s}`)}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted">
            <IconBase name="chevron-down" size={16} />
          </span>
        </div>

        {hasActive && (
          <button
            type="button"
            onClick={onClear}
            className="flex h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-brand-600 transition hover:bg-brand-50 dark:text-brand-400 dark:hover:bg-brand-500/10"
          >
            <IconBase name="x" size={14} /> {t('browse.clear')}
          </button>
        )}
      </div>
    </div>
  )
}
