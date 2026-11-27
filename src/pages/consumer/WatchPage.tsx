import { useEffect, useMemo } from 'react'
import { Link, useParams, useSearchParams, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useCatalogStore } from '@/stores/catalog'
import { useWatchStore } from '@/stores/watch'
import { findEpisode, firstEpisode } from '@/data/mock'
import { relatedTitles } from '@/data/query'
import { formatDuration } from '@/lib/format'
import VideoPlayerMock from '@/components/player/VideoPlayerMock'
import EpisodeRow from '@/components/title/EpisodeRow'
import TitleCard from '@/components/title/TitleCard'
import IconBase from '@/components/ui/IconBase'

export default function WatchPage() {
  const { t } = useTranslation()
  const { slug = '' } = useParams()
  const [params] = useSearchParams()
  const allTitles = useCatalogStore((s) => s.titles)
  const title = useMemo(() => allTitles.find((x) => x.slug === slug), [allTitles, slug])

  const progress = useWatchStore((s) => (title ? s.getProgress(title.slug) : undefined))
  const setProgress = useWatchStore((s) => s.setProgress)

  // resolve current episode for series
  const epId = params.get('ep') ?? progress?.episodeId
  const found = title && epId ? findEpisode(title, epId) : undefined
  const episode = found?.episode ?? (title ? firstEpisode(title) : undefined)
  const season = found?.season

  usePageTitle(title?.name)

  // mark as "in progress" when the player opens (continue-watching seed)
  useEffect(() => {
    if (!title) return
    if (!progress) setProgress(title.slug, 8, episode?.id)
  }, [title, progress, episode, setProgress])

  if (!title || title.status !== 'published') return <Navigate to="/browse" replace />

  const isSeries = title.type === 'series'
  const subtitle = isSeries && episode && season
    ? `${t('player.season', { season: season.number })} · ${t('player.episode', { episode: episode.number })} · ${episode.title}`
    : title.tagline

  const durationSeconds = (episode?.duration ?? title.runtime ?? 90) * 60

  // up next: remaining episodes of the season, else related titles
  const upNextEpisodes = isSeries && season
    ? season.episodes.filter((e) => !episode || e.number > episode.number).slice(0, 4)
    : []
  const related = relatedTitles(title.slug, 6)

  return (
    <div className="min-h-screen bg-gray-950 pb-16 pt-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link to={`/titulo/${title.slug}`} className="mb-4 inline-flex items-center gap-1.5 text-sm text-white/60 transition hover:text-white">
          <IconBase name="chevron-left" size={16} /> {t('player.back')}
        </Link>

        <VideoPlayerMock
          poster={title.backdrop}
          title={title.name}
          subtitle={subtitle}
          durationSeconds={durationSeconds}
          initialProgress={progress?.progress ?? 0}
        />

        <div className="mt-5">
          <h1 className="text-xl font-bold sm:text-2xl">{title.name}</h1>
          {isSeries && episode && (
            <p className="mt-1 text-sm text-white/60">
              {t('titleDetail.season', { number: season?.number ?? 1 })} · {episode.number}. {episode.title} · {formatDuration(episode.duration)}
            </p>
          )}
          <p className="mt-3 max-w-3xl text-sm text-white/75">{episode?.synopsis ?? title.synopsis}</p>
        </div>

        {/* up next */}
        {(upNextEpisodes.length > 0 || related.length > 0) && (
          <section className="mt-10">
            <h2 className="mb-3 text-lg font-bold">{t('player.upNext')}</h2>
            {upNextEpisodes.length > 0 ? (
              <div className="space-y-2">
                {upNextEpisodes.map((ep) => (
                  <EpisodeRow key={ep.id} episode={ep} titleSlug={title.slug} />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
                {related.map((r) => (
                  <TitleCard key={r.id} title={r} />
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  )
}
