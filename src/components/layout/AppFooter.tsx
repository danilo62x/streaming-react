import { useTranslation } from 'react-i18next'

export default function AppFooter() {
  const { t } = useTranslation()
  return (
    <footer className="border-t border-themed px-4 py-5 md:px-6 2xl:px-10">
      <div className="flex flex-col items-center justify-between gap-2 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {t('brand')}. {t('footer.rights')}</p>
        <div className="flex items-center gap-4">
          <a href="#" className="transition hover:text-body">{t('footer.terms')}</a>
          <a href="#" className="transition hover:text-body">{t('footer.privacy')}</a>
          <a href="#" className="transition hover:text-body">{t('footer.help')}</a>
        </div>
      </div>
    </footer>
  )
}
