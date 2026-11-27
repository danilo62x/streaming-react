import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { Title } from '@/data/types'
import { useWatchStore } from '@/stores/watch'
import { formatDuration, formatRating } from '@/lib/format'
import { totalEpisodes } from '@/data/mock'
import IconBase from '@/components/ui/IconBase'

interface Props {
  title: Title
  /** show a continue-watching progress bar at the bottom */
  showProgress?: boolean
}

/**
 * Poster card with a hover state that scales up and reveals quick actions and
 * metadata — the building block of every carousel row and the catalog grid.
 */
export default function TitleCard({ title, showProgress = false }: Props) {
  const { t } = useTranslation()
  const isInList = useWatchStore((s) => s.isInWatchlist(title.slug))
  const toggleWatchlist = useWatchStore((s) => s.toggleWatchlist)
  const progress = useWatchStore((s) => s.getProgress(title.slug))

  const meta =
    title.type === 'movie' && title.runtime
      ? formatDuration(title.runtime)
      : t('common.season', { count: title.seasons?.length ?? 0 })

  return (
    <div className="group relative w-full">
      <Link to={`/titulo/${title.slug}`} className="block">
        <div className="relative overflow-hidden rounded-xl bg-gray-800 shadow-theme-md ring-1 ring-white/5 transition-transform duration-300 group-hover:scale-[1.04] group-hover:ring-white/20">
          <div className="aspect-[2/3] w-full">
            <img src={title.poster} alt={title.name} loading="lazy" className="h-full w-full object-cover" />
          </div>

          <span className="absolute left-2 top-2 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white">
            {title.maturity}
          </span>

          {/* hover overlay */}
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/30 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <h3 className="line-clamp-2 text-sm font-semibold text-white">{title.name}</h3>
            <div className="mt-1 flex items-center gap-2 text-[11px] text-white/70">
              <span className="flex items-center gap-1 text-warning-400">
                <IconBase name="star" size={11} className="fill-current" /> {formatRating(title.rating)}
              </span>
              <span>·</span>
              <span>{title.year}</span>
              <span>·</span>
              <span>{title.type === 'series' ? `${totalEpisodes(title)} ${t('common.episodes').toLowerCase()}` : meta}</span>
            </div>
          </div>
        </div>
      </Link>

      {/* quick actions */}
      <div className="pointer-events-none absolute right-2 top-2 flex gap-1.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <Link
          to={`/assistir/${title.slug}`}
          className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-900 shadow-md transition hover:scale-105"
          aria-label={t('home.watchNow')}
        >
          <IconBase name="play" size={14} />
        </Link>
        <button
          type="button"
          onClick={() => toggleWatchlist(title.slug)}
          className={`pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border shadow-md transition hover:scale-105 ${
            isInList ? 'border-brand-500 bg-brand-500 text-white' : 'border-white/40 bg-black/60 text-white'
          }`}
          aria-label={t('titleDetail.addToList')}
        >
          <IconBase name={isInList ? 'check' : 'plus'} size={14} />
        </button>
      </div>

      {showProgress && progress && (
        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/15">
          <div className="h-full rounded-full bg-brand-500" style={{ width: `${progress.progress}%` }} />
        </div>
      )}
    </div>
  )
}
