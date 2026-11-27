import { useMemo, useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useCatalogStore } from '@/stores/catalog'
import { useWatchStore } from '@/stores/watch'
import { useUiStore } from '@/stores/ui'
import { relatedTitles } from '@/data/query'
import { totalEpisodes, getGenre } from '@/data/mock'
import { formatDuration, formatRating } from '@/lib/format'
import Tabs from '@/components/ui/Tabs'
import EpisodeRow from '@/components/title/EpisodeRow'
import TitleCard from '@/components/title/TitleCard'
import IconBase from '@/components/ui/IconBase'

export default function TitleDetailPage() {
  const { t } = useTranslation()
  const { slug = '' } = useParams()
  const allTitles = useCatalogStore((s) => s.titles)
  const title = useMemo(() => allTitles.find((x) => x.slug === slug), [allTitles, slug])

  const isInList = useWatchStore((s) => (title ? s.isInWatchlist(title.slug) : false))
  const toggleWatchlist = useWatchStore((s) => s.toggleWatchlist)
  const progress = useWatchStore((s) => (title ? s.getProgress(title.slug) : undefined))
  const notify = useUiStore((s) => s.notifySuccess)

  const [seasonIdx, setSeasonIdx] = useState(0)
  const [tab, setTab] = useState(0)

  usePageTitle(title?.name)

  if (!title || title.status !== 'published') return <Navigate to="/browse" replace />

  const related = relatedTitles(title.slug)
  const meta =
    title.type === 'movie' && title.runtime
      ? formatDuration(title.runtime)
      : t('common.season', { count: title.seasons?.length ?? 0 })

  const season = title.seasons?.[seasonIdx]

  const tabs = []
  if (title.type === 'series' && title.seasons?.length) {
    tabs.push({
      label: t('titleDetail.seasonsTab'),
      icon: 'tv',
      content: (
        <div className="space-y-4">
          {title.seasons.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {title.seasons.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSeasonIdx(i)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                    i === seasonIdx ? 'bg-brand-500 text-white' : 'border border-white/15 text-white/70 hover:text-white'
                  }`}
                >
                  {t('titleDetail.season', { number: s.number })}
                </button>
              ))}
            </div>
          )}
          <div className="space-y-2">
            {season?.episodes.map((ep) => (
              <EpisodeRow key={ep.id} episode={ep} titleSlug={title.slug} active={progress?.episodeId === ep.id} />
            ))}
          </div>
        </div>
      ),
    })
  }

  tabs.push({
    label: t('titleDetail.detailsTab'),
    icon: 'info',
    content: (
      <dl className="grid gap-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs uppercase tracking-wider text-white/40">{t('titleDetail.director')}</dt>
          <dd className="mt-1 text-sm text-white/90">{title.director}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider text-white/40">{t('titleDetail.cast')}</dt>
          <dd className="mt-1 text-sm text-white/90">{title.cast.join(', ') || '—'}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider text-white/40">{t('titleDetail.genresLabel')}</dt>
          <dd className="mt-1 text-sm text-white/90">{title.genres.map((g) => t(`genres.${getGenre(g)?.key ?? g}`)).join(', ')}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider text-white/40">{t('common.year')}</dt>
          <dd className="mt-1 text-sm text-white/90">{title.year}</dd>
        </div>
      </dl>
    ),
  })

  if (related.length) {
    tabs.push({
      label: t('titleDetail.relatedTab'),
      icon: 'film',
      content: (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {related.map((r) => (
            <TitleCard key={r.id} title={r} />
          ))}
        </div>
      ),
    })
  }

  return (
    <div className="bg-gray-950 pb-16 text-white">
      {/* backdrop hero */}
      <div className="relative min-h-[60vh] w-full">
        <img src={title.backdrop} alt={title.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/60 to-gray-950/30" />
        <div className="relative mx-auto flex min-h-[60vh] max-w-7xl flex-col justify-end px-4 pb-10 pt-28 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end">
            <img
              src={title.poster}
              alt={title.name}
              className="hidden w-40 shrink-0 rounded-xl shadow-theme-xl ring-1 ring-white/10 md:block"
            />
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                <IconBase name={title.type === 'series' ? 'tv' : 'film'} size={12} />
                {title.type === 'series' ? t('common.series') : t('common.movie')}
              </span>
              <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">{title.name}</h1>
              <p className="mt-2 text-base italic text-white/70">{title.tagline}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-white/80">
                <span className="flex items-center gap-1 font-semibold text-warning-400">
                  <IconBase name="star" size={15} className="fill-current" /> {formatRating(title.rating)}
                </span>
                <span>{title.year}</span>
                <span className="rounded border border-white/30 px-1.5 text-xs">{title.maturity}</span>
                <span>{meta}</span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to={`/assistir/${title.slug}`}
                  className="flex h-12 items-center gap-2 rounded-lg bg-white px-7 text-base font-semibold text-gray-900 transition hover:bg-white/90"
                >
                  <IconBase name="play" size={20} /> {progress && progress.progress > 0 ? t('titleDetail.resume') : t('titleDetail.watch')}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    const added = toggleWatchlist(title.slug)
                    notify(t(added ? 'titleDetail.addedToList' : 'titleDetail.removedFromList'))
                  }}
                  className="flex h-12 items-center gap-2 rounded-lg bg-white/15 px-6 text-base font-semibold backdrop-blur transition hover:bg-white/25"
                >
                  <IconBase name={isInList ? 'check' : 'plus'} size={20} /> {isInList ? t('titleDetail.inList') : t('titleDetail.addToList')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* body */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section className="mt-8">
          <h2 className="text-lg font-bold">{t('titleDetail.synopsis')}</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/75">{title.synopsis}</p>
        </section>

        <section className="mt-8 [&_*]:!text-white/80 [&_[role=tab][aria-selected=true]]:!text-white">
          <Tabs tabs={tabs} value={Math.min(tab, tabs.length - 1)} onChange={setTab} />
        </section>
      </div>
    </div>
  )
}
