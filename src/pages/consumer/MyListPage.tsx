import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useWatchStore } from '@/stores/watch'
import { useCatalogStore } from '@/stores/catalog'
import TitleCard from '@/components/title/TitleCard'
import EmptyState from '@/components/ui/EmptyState'

export default function MyListPage() {
  const { t } = useTranslation()
  usePageTitle(t('myList.title'))

  const watchlist = useWatchStore((s) => s.watchlist)
  const getTitle = useCatalogStore((s) => s.getTitle)

  const titles = watchlist
    .map((slug) => getTitle(slug))
    .filter((tt): tt is NonNullable<typeof tt> => Boolean(tt && tt.status === 'published'))

  return (
    <div className="min-h-screen bg-gray-950 pb-16 pt-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-6">
          <h1 className="text-2xl font-bold sm:text-3xl">{t('myList.title')}</h1>
          <p className="mt-1 text-sm text-white/60">{t('myList.subtitle')}</p>
        </header>

        {titles.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02]">
            <EmptyState
              icon="plus"
              title={t('myList.emptyTitle')}
              description={t('myList.emptyDesc')}
              action={
                <Link to="/browse" className="inline-flex h-11 items-center rounded-lg bg-brand-500 px-5 text-sm font-medium text-white transition hover:bg-brand-600">
                  {t('myList.browse')}
                </Link>
              }
            />
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {titles.map((tt) => (
              <TitleCard key={tt.id} title={tt} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
