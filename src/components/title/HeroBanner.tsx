import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { Title } from '@/data/types'
import { useWatchStore } from '@/stores/watch'
import { useUiStore } from '@/stores/ui'
import { formatDuration, formatRating } from '@/lib/format'
import { totalEpisodes, getGenre } from '@/data/mock'
import IconBase from '@/components/ui/IconBase'

function genreKey(slug: string): string {
  return getGenre(slug)?.key ?? slug
}

interface Props {
  title: Title
}

/** Full-bleed backdrop hero with title overlay and play / my-list actions. */
export default function HeroBanner({ title }: Props) {
  const { t } = useTranslation()
  const isInList = useWatchStore((s) => s.isInWatchlist(title.slug))
  const toggleWatchlist = useWatchStore((s) => s.toggleWatchlist)
  const notify = useUiStore((s) => s.notifySuccess)

  const meta =
    title.type === 'movie' && title.runtime
      ? formatDuration(title.runtime)
      : `${totalEpisodes(title)} ${t('common.episodes').toLowerCase()}`

  return (
    <section className="relative min-h-[78vh] w-full">
      <img src={title.backdrop} alt={title.name} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/10 to-gray-950/40" />

      <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-500/90 px-3 py-1 text-xs font-semibold text-white">
            <IconBase name={title.type === 'series' ? 'tv' : 'film'} size={12} />
            {t('home.featuredBadge')}
          </span>

          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">{title.name}</h1>
          <p className="mt-3 text-base italic text-white/70 sm:text-lg">{title.tagline}</p>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-white/80">
            <span className="flex items-center gap-1 font-semibold text-warning-400">
              <IconBase name="star" size={15} className="fill-current" /> {formatRating(title.rating)}
            </span>
            <span>{title.year}</span>
            <span className="rounded border border-white/30 px-1.5 text-xs">{title.maturity}</span>
            <span>{meta}</span>
            <span className="capitalize">
              {title.genres.map((g) => t(`genres.${genreKey(g)}`)).join(' · ')}
            </span>
          </div>

          <p className="mt-4 line-clamp-3 max-w-xl text-sm text-white/80 sm:text-base">{title.synopsis}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to={`/assistir/${title.slug}`}
              className="flex h-12 items-center gap-2 rounded-lg bg-white px-7 text-base font-semibold text-gray-900 transition hover:bg-white/90"
            >
              <IconBase name="play" size={20} /> {t('home.watchNow')}
            </Link>
            <button
              type="button"
              onClick={() => {
                const added = toggleWatchlist(title.slug)
                notify(t(added ? 'titleDetail.addedToList' : 'titleDetail.removedFromList'))
              }}
              className="flex h-12 items-center gap-2 rounded-lg bg-white/15 px-6 text-base font-semibold text-white backdrop-blur transition hover:bg-white/25"
            >
              <IconBase name={isInList ? 'check' : 'plus'} size={20} /> {t('titleDetail.addToList')}
            </button>
            <Link
              to={`/titulo/${title.slug}`}
              className="flex h-12 items-center gap-2 rounded-lg border border-white/30 px-6 text-base font-semibold text-white transition hover:bg-white/10"
            >
              <IconBase name="info" size={20} /> {t('home.moreInfo')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
