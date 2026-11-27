import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatTimecode } from '@/lib/format'
import IconBase from '@/components/ui/IconBase'

interface Props {
  /** poster/backdrop shown in the video area */
  poster: string
  /** title displayed in the top overlay */
  title: string
  /** sub label (e.g. "T1 · E3 · Episode name") */
  subtitle?: string
  /** total runtime in seconds, used to render the seekbar/timecodes */
  durationSeconds?: number
  /** initial progress 0..100 */
  initialProgress?: number
}

/**
 * Fully styled but intentionally non-functional player. The controls are
 * interactive enough to feel real (play/pause, seek scrubbing, mute, volume)
 * without actually streaming anything.
 */
export default function VideoPlayerMock({
  poster,
  title,
  subtitle,
  durationSeconds = 5400,
  initialProgress = 0,
}: Props) {
  const { t } = useTranslation()
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(initialProgress)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(80)

  const current = Math.round((progress / 100) * durationSeconds)

  return (
    <div className="group relative aspect-video w-full overflow-hidden rounded-xl bg-black ring-1 ring-white/10">
      <img src={poster} alt={title} className="absolute inset-0 h-full w-full object-cover opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/40" />

      {/* top overlay */}
      <div className="absolute left-0 right-0 top-0 flex items-start justify-between p-4 sm:p-6">
        <div>
          <p className="text-xs uppercase tracking-wider text-white/60">{t('player.playing')}</p>
          <h2 className="mt-1 text-lg font-bold text-white sm:text-2xl">{title}</h2>
          {subtitle && <p className="text-sm text-white/70">{subtitle}</p>}
        </div>
      </div>

      {/* center play / pause */}
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        className="absolute inset-0 flex items-center justify-center"
        aria-label={playing ? 'Pause' : 'Play'}
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition group-hover:bg-white/25 sm:h-20 sm:w-20">
          <IconBase name={playing ? 'pause' : 'play'} size={32} />
        </span>
      </button>

      {/* controls bar */}
      <div className="absolute inset-x-0 bottom-0 space-y-2 bg-gradient-to-t from-black/90 to-transparent p-4 sm:p-5">
        {/* seekbar */}
        <input
          type="range"
          min={0}
          max={100}
          value={progress}
          onChange={(e) => setProgress(Number(e.target.value))}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/25"
          style={{ background: `linear-gradient(to right, #465fff ${progress}%, rgba(255,255,255,0.25) ${progress}%)` }}
          aria-label="Seek"
        />

        <div className="flex items-center gap-3 text-white">
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label="Play/Pause">
            <IconBase name={playing ? 'pause' : 'play'} size={22} />
          </button>
          <button type="button" onClick={() => setProgress((p) => Math.max(0, p - 5))} aria-label="Rewind">
            <IconBase name="skip-back" size={20} />
          </button>
          <button type="button" onClick={() => setProgress((p) => Math.min(100, p + 5))} aria-label="Forward">
            <IconBase name="skip-forward" size={20} />
          </button>

          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setMuted((m) => !m)} aria-label="Mute">
              <IconBase name={muted || volume === 0 ? 'volume-x' : 'volume'} size={20} />
            </button>
            <input
              type="range"
              min={0}
              max={100}
              value={muted ? 0 : volume}
              onChange={(e) => {
                setVolume(Number(e.target.value))
                setMuted(false)
              }}
              className="hidden h-1 w-20 cursor-pointer appearance-none rounded-full bg-white/25 sm:block"
              aria-label="Volume"
            />
          </div>

          <span className="ml-1 text-xs tabular-nums text-white/80">
            {formatTimecode(current)} / {formatTimecode(durationSeconds)}
          </span>

          <div className="ml-auto flex items-center gap-3">
            <span className="hidden rounded border border-white/30 px-1.5 text-[10px] font-semibold sm:inline">{t('player.subtitles')}</span>
            <button type="button" aria-label={t('player.quality')}>
              <IconBase name="settings2" size={20} />
            </button>
            <button type="button" aria-label="Fullscreen">
              <IconBase name="fullscreen" size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
