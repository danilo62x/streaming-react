import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useCatalogStore } from '@/stores/catalog'
import { filterTitles, sortTitles, paginate } from '@/data/query'
import type { SortKey } from '@/data/types'
import TitleCard from '@/components/title/TitleCard'
import FilterBar from '@/components/title/FilterBar'
import Pagination from '@/components/ui/Pagination'
import EmptyState from '@/components/ui/EmptyState'
import IconBase from '@/components/ui/IconBase'

const PER_PAGE = 18

export default function BrowsePage() {
  const { t } = useTranslation()
  usePageTitle(t('browse.title'))
  const [params, setParams] = useSearchParams()
  const allTitles = useCatalogStore((s) => s.titles)

  const [query, setQuery] = useState(params.get('q') ?? '')
  const [genre, setGenre] = useState(params.get('genre') ?? '')
  const [type, setType] = useState(params.get('type') ?? '')
  const [sort, setSort] = useState<SortKey>((params.get('sort') as SortKey) || 'relevance')
  const [page, setPage] = useState(1)

  // keep the query input synced when arriving from the navbar search
  useEffect(() => {
    setQuery(params.get('q') ?? '')
    setGenre(params.get('genre') ?? '')
    setSort((params.get('sort') as SortKey) || 'relevance')
  }, [params])

  const results = useMemo(() => {
    const filtered = filterTitles(allTitles, { query, genre, type, publishedOnly: true })
    return sortTitles(filtered, sort)
  }, [allTitles, query, genre, type, sort])

  const totalPages = Math.ceil(results.length / PER_PAGE)
  const pageItems = paginate(results, Math.min(page, totalPages || 1), PER_PAGE)

  const hasActive = Boolean(query || genre || type || sort !== 'relevance')

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
    setPage(1)
  }

  return (
    <div className="bg-gray-950 pb-16 pt-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-6">
          <h1 className="text-2xl font-bold sm:text-3xl">{t('browse.title')}</h1>
          <p className="mt-1 text-sm text-white/60">{t('browse.subtitle')}</p>
        </header>

        {/* search input */}
        <div className="mb-5 max-w-md">
          <div className="relative">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/50">
              <IconBase name="search" size={18} />
            </span>
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                updateParam('q', e.target.value)
              }}
              placeholder={t('common.searchPlaceholder')}
              className="h-11 w-full rounded-full border border-white/15 bg-white/5 pl-11 pr-4 text-sm text-white placeholder:text-white/40 outline-none focus:border-brand-400"
            />
          </div>
        </div>

        <FilterBar
          genre={genre}
          type={type}
          sort={sort}
          onGenre={(g) => {
            setGenre(g)
            updateParam('genre', g)
          }}
          onType={(ty) => {
            setType(ty)
            updateParam('type', ty)
          }}
          onSort={(s) => {
            setSort(s)
            updateParam('sort', s === 'relevance' ? '' : s)
          }}
          onClear={() => {
            setQuery('')
            setGenre('')
            setType('')
            setSort('relevance')
            setParams({}, { replace: true })
            setPage(1)
          }}
          hasActive={hasActive}
        />

        <p className="mt-6 text-sm text-white/50">{t('browse.results', { count: results.length })}</p>

        {pageItems.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02]">
            <EmptyState icon="film" title={t('browse.emptyTitle')} description={t('browse.emptyDesc')} />
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {pageItems.map((tt) => (
              <TitleCard key={tt.id} title={tt} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-10">
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </div>
        )}
      </div>
    </div>
  )
}
