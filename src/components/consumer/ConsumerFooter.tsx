import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { genres } from '@/data/mock'
import IconBase from '@/components/ui/IconBase'

const COMPANY = ['footer.about', 'footer.careers', 'footer.press', 'footer.blog']
const SUPPORT = ['footer.help', 'footer.faq', 'footer.terms', 'footer.privacy']
const SOCIAL = ['globe', 'mail', 'message-circle', 'star']
const DEVICES = ['tv', 'monitor', 'smartphone', 'cast']

export default function ConsumerFooter() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-white/10 bg-gray-950 text-white/70">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white">
                <IconBase name="play" size={18} />
              </span>
              <span className="text-lg font-bold text-white">{t('brand')}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm">{t('footer.tagline')}</p>
            <div className="mt-5 flex gap-2">
              {SOCIAL.map((icon) => (
                <a key={icon} href="#" aria-label={icon} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition hover:border-white/40 hover:text-white">
                  <IconBase name={icon} size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">{t('footer.explore')}</h3>
            <ul className="mt-4 space-y-3">
              {genres.slice(0, 5).map((g) => (
                <li key={g.slug}>
                  <Link to={`/browse?genre=${g.slug}`} className="text-sm transition hover:text-white">
                    {t(`genres.${g.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">{t('footer.company')}</h3>
            <ul className="mt-4 space-y-3">
              {COMPANY.map((key) => (
                <li key={key}>
                  <a href="#" className="text-sm transition hover:text-white">{t(key)}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">{t('footer.support')}</h3>
            <ul className="mt-4 space-y-3">
              {SUPPORT.map((key) => (
                <li key={key}>
                  <a href="#" className="text-sm transition hover:text-white">{t(key)}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm">© {new Date().getFullYear()} {t('brand')}. {t('footer.rights')}</p>
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-wider text-white/40">{t('footer.devices')}</span>
            {DEVICES.map((d) => (
              <IconBase key={d} name={d} size={18} className="text-white/50" />
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
