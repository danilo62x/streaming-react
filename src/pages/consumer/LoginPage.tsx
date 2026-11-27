import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useAuthStore, DEMO_CREDENTIALS } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { TextField } from '@/components/ui/FormikField'
import IconBase from '@/components/ui/IconBase'

export default function LoginPage() {
  const { t } = useTranslation()
  usePageTitle(t('auth.loginTitle'))
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const login = useAuthStore((s) => s.login)
  const notify = useUiStore((s) => s.notifySuccess)
  const [showPw, setShowPw] = useState(false)

  const redirect = params.get('redirect') || '/app'

  const schema = Yup.object({
    email: Yup.string().email(t('auth.invalidEmail')).required(t('auth.required')),
    password: Yup.string().min(6, t('auth.minPassword')).required(t('auth.required')),
  })

  return (
    <AuthShell title={t('auth.loginTitle')} subtitle={t('auth.loginSubtitle')}>
      <Formik
        initialValues={{ email: DEMO_CREDENTIALS.email, password: DEMO_CREDENTIALS.password }}
        validationSchema={schema}
        onSubmit={async (values) => {
          const ok = await login(values.email, values.password)
          if (ok) {
            notify(t('auth.welcome', { name: values.email.split('@')[0] }))
            navigate(redirect)
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-4">
            <TextField label={t('auth.email')} name="email" type="email" placeholder={t('auth.emailPlaceholder')} />
            <div className="relative">
              <TextField label={t('auth.password')} name="password" type={showPw ? 'text' : 'password'} placeholder={t('auth.passwordPlaceholder')} />
              <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3 top-9 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                <IconBase name={showPw ? 'eye-off' : 'eye'} size={18} />
              </button>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="h-11 w-full rounded-lg bg-brand-500 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:opacity-60"
            >
              {isSubmitting ? t('common.loading') : t('auth.signIn')}
            </button>
          </Form>
        )}
      </Formik>

      <p className="mt-5 text-center text-sm text-muted">
        {t('auth.noAccount')}{' '}
        <Link to="/registro" className="font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400">
          {t('auth.createOne')}
        </Link>
      </p>
    </AuthShell>
  )
}

interface ShellProps {
  title: string
  subtitle: string
  children: React.ReactNode
}

export function AuthShell({ title, subtitle, children }: ShellProps) {
  const { t } = useTranslation()
  return (
    <div className="flex min-h-screen">
      {/* form side */}
      <div className="flex w-full flex-col justify-center px-5 py-10 sm:px-10 lg:w-1/2" style={{ backgroundColor: 'var(--tx-body-bg)' }}>
        <div className="mx-auto w-full max-w-sm">
          <Link to="/" className="mb-8 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white">
              <IconBase name="play" size={18} />
            </span>
            <span className="text-lg font-bold text-heading">{t('brand')}</span>
          </Link>

          <h1 className="text-2xl font-bold text-heading">{title}</h1>
          <p className="mt-1.5 text-sm text-muted">{subtitle}</p>

          <div className="mt-7">{children}</div>

          <div className="mt-6 rounded-lg border border-themed bg-brand-50 px-4 py-3 text-xs text-brand-700 dark:bg-brand-500/10 dark:text-brand-300">
            {t('auth.demoHint', { email: DEMO_CREDENTIALS.email, password: DEMO_CREDENTIALS.password })}
          </div>

          <Link to="/" className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-body">
            <IconBase name="chevron-left" size={16} /> {t('auth.backHome')}
          </Link>
        </div>
      </div>

      {/* visual side */}
      <div className="relative hidden lg:block lg:w-1/2">
        <img src="https://images.unsplash.com/photo-1609619385002-f40f1df9b7eb?w=1200&h=1600&fit=crop&q=70&auto=format" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-tr from-gray-950/90 via-brand-900/60 to-brand-600/40" />
        <div className="absolute bottom-12 left-12 right-12 text-white">
          <h2 className="text-3xl font-extrabold leading-tight">{t('footer.tagline')}</h2>
        </div>
      </div>
    </div>
  )
}
