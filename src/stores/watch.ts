import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { progressSeeds } from '@/data/mock'

export interface ProgressEntry {
  /** 0..100 */
  progress: number
  /** for series, the episode currently in progress */
  episodeId?: string
  /** ISO timestamp of the last view, used to order "continue watching" */
  watchedAt: string
}

interface WatchState {
  /** title slugs the user added to "Minha lista" */
  watchlist: string[]
  /** titleSlug -> progress entry */
  progress: Record<string, ProgressEntry>

  isInWatchlist: (slug: string) => boolean
  toggleWatchlist: (slug: string) => boolean
  addToWatchlist: (slug: string) => void
  removeFromWatchlist: (slug: string) => void

  getProgress: (slug: string) => ProgressEntry | undefined
  setProgress: (slug: string, progress: number, episodeId?: string) => void
  clearProgress: (slug: string) => void
  /** slugs with in-progress playback, newest first */
  continueWatching: () => string[]
}

const seededProgress: Record<string, ProgressEntry> = Object.fromEntries(
  progressSeeds.map((p) => [p.titleSlug, { progress: p.progress, episodeId: p.episodeId, watchedAt: p.watchedAt }])
)

export const useWatchStore = create<WatchState>()(
  persist(
    (set, get) => ({
      watchlist: ['engrenagem', 'maestro', 'estrelas-cadentes'],
      progress: seededProgress,

      isInWatchlist(slug) {
        return get().watchlist.includes(slug)
      },
      toggleWatchlist(slug) {
        const has = get().isInWatchlist(slug)
        if (has) get().removeFromWatchlist(slug)
        else get().addToWatchlist(slug)
        return !has
      },
      addToWatchlist(slug) {
        if (get().isInWatchlist(slug)) return
        set({ watchlist: [slug, ...get().watchlist] })
      },
      removeFromWatchlist(slug) {
        set({ watchlist: get().watchlist.filter((s) => s !== slug) })
      },

      getProgress(slug) {
        return get().progress[slug]
      },
      setProgress(slug, progress, episodeId) {
        set({
          progress: {
            ...get().progress,
            [slug]: { progress: Math.min(100, Math.max(0, progress)), episodeId, watchedAt: new Date().toISOString() },
          },
        })
      },
      clearProgress(slug) {
        const next = { ...get().progress }
        delete next[slug]
        set({ progress: next })
      },
      continueWatching() {
        return Object.entries(get().progress)
          .filter(([, p]) => p.progress > 0 && p.progress < 98)
          .sort((a, b) => +new Date(b[1].watchedAt) - +new Date(a[1].watchedAt))
          .map(([slug]) => slug)
      },
    }),
    {
      name: 'st-watch',
      partialize: (s) => ({ watchlist: s.watchlist, progress: s.progress }),
    }
  )
)
