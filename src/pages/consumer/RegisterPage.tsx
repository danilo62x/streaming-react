import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { TextField } from '@/components/ui/FormikField'
import { AuthShell } from './LoginPage'

export default function RegisterPage() {
  const { t } = useTranslation()
  usePageTitle(t('auth.registerTitle'))
  const navigate = useNavigate()
  const register = useAuthStore((s) => s.register)
  const notify = useUiStore((s) => s.notifySuccess)

  const schema = Yup.object({
    name: Yup.string().required(t('auth.required')),
    email: Yup.string().email(t('auth.invalidEmail')).required(t('auth.required')),
    password: Yup.string().min(6, t('auth.minPassword')).required(t('auth.required')),
  })

  return (
    <AuthShell title={t('auth.registerTitle')} subtitle={t('auth.registerSubtitle')}>
      <Formik
        initialValues={{ name: '', email: '', password: '' }}
        validationSchema={schema}
        onSubmit={async (values) => {
          const ok = await register(values.name, values.email, values.password)
          if (ok) {
            notify(t('auth.welcome', { name: values.name }))
            navigate('/app')
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-4">
            <TextField label={t('auth.name')} name="name" placeholder={t('auth.namePlaceholder')} />
            <TextField label={t('auth.email')} name="email" type="email" placeholder={t('auth.emailPlaceholder')} />
            <TextField label={t('auth.password')} name="password" type="password" placeholder={t('auth.passwordPlaceholder')} />
            <button
              type="submit"
              disabled={isSubmitting}
              className="h-11 w-full rounded-lg bg-brand-500 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:opacity-60"
            >
              {isSubmitting ? t('common.loading') : t('auth.signUp')}
            </button>
          </Form>
        )}
      </Formik>

      <p className="mt-5 text-center text-sm text-muted">
        {t('auth.hasAccount')}{' '}
        <Link to="/login" className="font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400">
          {t('auth.doLogin')}
        </Link>
      </p>
    </AuthShell>
  )
}
