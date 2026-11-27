import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { LANGUAGES } from '@/i18n'
import Tabs from '@/components/ui/Tabs'
import SwitchToggle from '@/components/ui/SwitchToggle'
import Avatar from '@/components/ui/Avatar'

export default function SettingsPage() {
  const { t, i18n } = useTranslation()
  usePageTitle(t('settings.title'))
  const user = useAuthStore((s) => s.user)
  const updateProfile = useAuthStore((s) => s.updateProfile)
  const darkMode = useUiStore((s) => s.darkMode)
  const setDarkMode = useUiStore((s) => s.setDarkMode)
  const notify = useUiStore((s) => s.notifySuccess)

  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [autoplay, setAutoplay] = useState(true)
  const [maturityFilter, setMaturityFilter] = useState(false)
  const [platformName, setPlatformName] = useState('Streamly')
  const [supportEmail, setSupportEmail] = useState('suporte@streamly.com')
  const [notifs, setNotifs] = useState({ newTitles: true, billing: true, digest: false })

  const input = 'focus-ring w-full rounded-lg border border-themed bg-transparent px-3.5 py-2.5 text-sm text-body'

  const tabs = [
    {
      label: t('settings.tabProfile'),
      icon: 'user',
      content: (
        <div className="max-w-lg space-y-5">
          <div className="flex items-center gap-4">
            <Avatar src={user?.avatar} name={user?.name} size="xl" />
            <div>
              <p className="font-medium text-heading">{user?.name}</p>
              <p className="text-sm text-muted">{user?.role}</p>
            </div>
          </div>
          <Field label={t('settings.name')}>
            <input className={input} value={name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <Field label={t('settings.email')}>
            <input className={input} type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </Field>
          <SaveButton onClick={() => { updateProfile({ name, email }); notify(t('settings.saved')) }} />
        </div>
      ),
    },
    {
      label: t('settings.tabPlatform'),
      icon: 'settings',
      content: (
        <div className="max-w-lg space-y-5">
          <Field label={t('settings.platformName')}>
            <input className={input} value={platformName} onChange={(e) => setPlatformName(e.target.value)} />
          </Field>
          <Field label={t('settings.supportEmail')}>
            <input className={input} type="email" value={supportEmail} onChange={(e) => setSupportEmail(e.target.value)} />
          </Field>
          <Field label={t('settings.language')}>
            <select className={input} value={i18n.language} onChange={(e) => i18n.changeLanguage(e.target.value)}>
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>{l.label}</option>
              ))}
            </select>
          </Field>
          <ToggleRow title={t('settings.darkMode')} desc={t('settings.darkModeDesc')} checked={darkMode} onChange={setDarkMode} />
          <ToggleRow title={t('settings.autoplay')} desc={t('settings.autoplayDesc')} checked={autoplay} onChange={setAutoplay} />
          <ToggleRow title={t('settings.maturityFilter')} desc={t('settings.maturityFilterDesc')} checked={maturityFilter} onChange={setMaturityFilter} />
          <SaveButton onClick={() => notify(t('settings.saved'))} />
        </div>
      ),
    },
    {
      label: t('settings.tabNotifications'),
      icon: 'bell',
      content: (
        <div className="max-w-lg space-y-5">
          <ToggleRow title={t('settings.notifyNewTitles')} desc={t('settings.notifyNewTitlesDesc')} checked={notifs.newTitles} onChange={(v) => setNotifs((n) => ({ ...n, newTitles: v }))} />
          <ToggleRow title={t('settings.notifyBilling')} desc={t('settings.notifyBillingDesc')} checked={notifs.billing} onChange={(v) => setNotifs((n) => ({ ...n, billing: v }))} />
          <ToggleRow title={t('settings.notifyDigest')} desc={t('settings.notifyDigestDesc')} checked={notifs.digest} onChange={(v) => setNotifs((n) => ({ ...n, digest: v }))} />
          <SaveButton onClick={() => notify(t('settings.saved'))} />
        </div>
      ),
    },
  ]

  const [tab, setTab] = useState(0)

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-heading">{t('settings.title')}</h1>
        <p className="mt-1 text-sm text-muted">{t('settings.subtitle')}</p>
      </header>
      <div className="surface-card rounded-2xl border p-5">
        <Tabs tabs={tabs} value={tab} onChange={setTab} />
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-heading">{label}</label>
      {children}
    </div>
  )
}

function ToggleRow({ title, desc, checked, onChange }: { title: string; desc: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-themed p-4">
      <div>
        <p className="text-sm font-medium text-heading">{title}</p>
        <p className="mt-0.5 text-xs text-muted">{desc}</p>
      </div>
      <SwitchToggle checked={checked} onChange={onChange} />
    </div>
  )
}

function SaveButton({ onClick }: { onClick: () => void }) {
  const { t } = useTranslation()
  return (
    <button type="button" onClick={onClick} className="h-11 rounded-lg bg-brand-500 px-6 text-sm font-semibold text-white transition hover:bg-brand-600">
      {t('common.save')}
    </button>
  )
}
