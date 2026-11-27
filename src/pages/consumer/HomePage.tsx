import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useWatchStore } from '@/stores/watch'
import { useCatalogStore } from '@/stores/catalog'
import {
  featuredTitle,
  trendingTitles,
  newReleases,
  topRated,
  byGenreRows,
} from '@/data/query'
import HeroBanner from '@/components/title/HeroBanner'
import ContentRow from '@/components/title/ContentRow'

export default function HomePage() {
  const { t } = useTranslation()
  usePageTitle()

  // depend on catalog so admin publish/unpublish reflects here
  const titles = useCatalogStore((s) => s.titles)
  const continueSlugs = useWatchStore((s) => s.continueWatching())
  const getTitle = useCatalogStore((s) => s.getTitle)

  const featured = useMemo(() => featuredTitle(), [titles])
  const trending = useMemo(() => trendingTitles(), [titles])
  const releases = useMemo(() => newReleases(), [titles])
  const rated = useMemo(() => topRated(), [titles])
  const rows = useMemo(() => byGenreRows(), [titles])

  const continueTitles = continueSlugs
    .map((slug) => getTitle(slug))
    .filter((tt): tt is NonNullable<typeof tt> => Boolean(tt && tt.status === 'published'))

  return (
    <div className="bg-gray-950 pb-16">
      <HeroBanner title={featured} />

      <div className="relative z-10 -mt-12 space-y-10">
        {continueTitles.length > 0 && (
          <ContentRow title={t('home.continueWatching')} titles={continueTitles} showProgress />
        )}
        <ContentRow title={t('home.trending')} titles={trending} href="/browse" />
        <ContentRow title={t('home.newReleases')} titles={releases} href="/browse?sort=newest" />
        <ContentRow title={t('home.topRated')} titles={rated} href="/browse?sort=rating" />
        {rows.map((row) => (
          <ContentRow
            key={row.slug}
            title={t(`genres.${row.key}`)}
            titles={row.titles}
            href={`/browse?genre=${row.slug}`}
          />
        ))}
      </div>
    </div>
  )
}
