import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import IconBase from '@/components/ui/IconBase'

export default function NotFoundPage() {
  const { t } = useTranslation()
  usePageTitle(t('notFound.title'))

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-950 px-4 text-center text-white">
      <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-400">
        <IconBase name="film" size={40} />
      </span>
      <p className="mt-8 text-7xl font-extrabold tracking-tight">404</p>
      <h1 className="mt-3 text-xl font-bold">{t('notFound.title')}</h1>
      <p className="mt-2 max-w-md text-sm text-white/60">{t('notFound.desc')}</p>
      <Link
        to="/"
        className="mt-8 flex h-11 items-center gap-2 rounded-lg bg-brand-500 px-6 text-sm font-semibold text-white transition hover:bg-brand-600"
      >
        <IconBase name="play" size={18} /> {t('notFound.home')}
      </Link>
    </div>
  )
}
