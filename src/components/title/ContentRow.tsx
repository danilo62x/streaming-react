import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { Title } from '@/data/types'
import TitleCard from './TitleCard'
import IconBase from '@/components/ui/IconBase'

interface Props {
  title: string
  titles: Title[]
  /** optional "see all" link */
  href?: string
  showProgress?: boolean
}

/** Horizontally-scrolling carousel of TitleCards with arrow controls. */
export default function ContentRow({ title, titles, href, showProgress }: Props) {
  const { t } = useTranslation()
  const scroller = useRef<HTMLDivElement | null>(null)

  if (titles.length === 0) return null

  const scrollBy = (dir: number) => {
    const el = scroller.current
    if (!el) return
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: 'smooth' })
  }

  return (
    <section className="group/row relative">
      <div className="mb-3 flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <h2 className="text-lg font-bold text-white sm:text-xl">{title}</h2>
        {href && (
          <Link to={href} className="flex items-center gap-1 text-sm font-medium text-white/60 transition hover:text-white">
            {t('common.viewAll')} <IconBase name="chevron-right" size={14} />
          </Link>
        )}
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => scrollBy(-1)}
          className="absolute left-0 top-0 z-10 hidden h-full w-12 items-center justify-center bg-gradient-to-r from-gray-950 to-transparent text-white opacity-0 transition-opacity hover:opacity-100 group-hover/row:opacity-100 lg:flex"
          aria-label="Scroll left"
        >
          <IconBase name="chevron-left" size={28} />
        </button>

        <div
          ref={scroller}
          className="no-scrollbar flex gap-3 overflow-x-auto scroll-smooth px-4 pb-2 sm:px-6 lg:px-8"
        >
          {titles.map((tt) => (
            <div key={tt.id} className="w-32 shrink-0 sm:w-36 md:w-40 lg:w-44">
              <TitleCard title={tt} showProgress={showProgress} />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollBy(1)}
          className="absolute right-0 top-0 z-10 hidden h-full w-12 items-center justify-center bg-gradient-to-l from-gray-950 to-transparent text-white opacity-0 transition-opacity hover:opacity-100 group-hover/row:opacity-100 lg:flex"
          aria-label="Scroll right"
        >
          <IconBase name="chevron-right" size={28} />
        </button>
      </div>
    </section>
  )
}
