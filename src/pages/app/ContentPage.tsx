import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { ColumnDef } from '@tanstack/react-table'
import { Formik, Form } from 'formik'
import * as Yup from 'yup'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useCatalogStore, type NewTitleInput } from '@/stores/catalog'
import { useUiStore } from '@/stores/ui'
import { getGenre } from '@/data/mock'
import type { Title, TitleType, Maturity } from '@/data/types'
import { formatRating } from '@/lib/format'
import DataTable from '@/components/ui/DataTable'
import ModalBase from '@/components/ui/ModalBase'
import Badge from '@/components/ui/Badge'
import { TextField, SelectField, TextAreaField } from '@/components/ui/FormikField'
import IconBase from '@/components/ui/IconBase'

const MATURITIES: Maturity[] = ['L', '10', '12', '14', '16', '18']

export default function ContentPage() {
  const { t } = useTranslation()
  usePageTitle(t('content.title'))

  const titles = useCatalogStore((s) => s.titles)
  const addTitle = useCatalogStore((s) => s.addTitle)
  const updateTitle = useCatalogStore((s) => s.updateTitle)
  const publish = useCatalogStore((s) => s.publish)
  const removeTitle = useCatalogStore((s) => s.removeTitle)
  const notify = useUiStore((s) => s.notifySuccess)

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Title | null>(null)

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }
  const openEdit = (title: Title) => {
    setEditing(title)
    setModalOpen(true)
  }

  const schema = Yup.object({
    name: Yup.string().required(t('auth.required')),
    type: Yup.string().required(),
    year: Yup.number().min(1900).max(2100).required(),
    rating: Yup.number().min(0).max(10).required(),
    synopsis: Yup.string().required(t('auth.required')),
  })

  const columns = useMemo<ColumnDef<Title, any>[]>(
    () => [
      {
        accessorKey: 'name',
        header: t('content.colName'),
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <img src={row.original.poster} alt="" className="h-12 w-9 rounded object-cover" />
            <div>
              <p className="font-medium text-heading">{row.original.name}</p>
              <p className="text-xs text-muted">{row.original.director}</p>
            </div>
          </div>
        ),
      },
      {
        accessorKey: 'type',
        header: t('content.colType'),
        cell: ({ getValue }) => (
          <Badge color="gray" icon={getValue() === 'series' ? 'tv' : 'film'}>
            {getValue() === 'series' ? t('common.series') : t('common.movie')}
          </Badge>
        ),
      },
      {
        id: 'genre',
        header: t('content.colGenre'),
        accessorFn: (r) => r.genres[0],
        cell: ({ row }) => (
          <span className="text-sm text-body">
            {row.original.genres.map((g) => t(`genres.${getGenre(g)?.key ?? g}`)).slice(0, 2).join(', ')}
          </span>
        ),
      },
      { accessorKey: 'year', header: t('content.colYear') },
      {
        accessorKey: 'rating',
        header: t('content.colRating'),
        cell: ({ getValue }) => (
          <span className="inline-flex items-center gap-1 font-medium text-warning-600">
            <IconBase name="star" size={13} className="fill-current" /> {formatRating(getValue() as number)}
          </span>
        ),
      },
      {
        accessorKey: 'status',
        header: t('content.colStatus'),
        cell: ({ row }) => (
          <Badge color={row.original.status === 'published' ? 'success' : 'gray'} dot>
            {row.original.status === 'published' ? t('common.published') : t('common.draft')}
          </Badge>
        ),
      },
      {
        id: 'actions',
        header: t('content.colActions'),
        enableSorting: false,
        cell: ({ row }) => {
          const tt = row.original
          const published = tt.status === 'published'
          return (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  publish(tt.slug, !published)
                  notify(t(published ? 'content.unpublishedToast' : 'content.publishedToast'))
                }}
                className="rounded-lg p-1.5 text-muted hover:bg-gray-100 hover:text-success-600 dark:hover:bg-gray-800"
                title={published ? t('content.unpublish') : t('content.publish')}
              >
                <IconBase name={published ? 'eye-off' : 'eye'} size={16} />
              </button>
              <button
                type="button"
                onClick={() => openEdit(tt)}
                className="rounded-lg p-1.5 text-muted hover:bg-gray-100 hover:text-brand-600 dark:hover:bg-gray-800"
                title={t('common.edit')}
              >
                <IconBase name="edit" size={16} />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm(t('content.confirmDelete'))) {
                    removeTitle(tt.slug)
                    notify(t('content.removed'))
                  }
                }}
                className="rounded-lg p-1.5 text-muted hover:bg-gray-100 hover:text-error-600 dark:hover:bg-gray-800"
                title={t('common.delete')}
              >
                <IconBase name="trash" size={16} />
              </button>
            </div>
          )
        },
      },
    ],
    [t, publish, removeTitle, notify]
  )

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-heading">{t('content.title')}</h1>
          <p className="mt-1 text-sm text-muted">{t('content.subtitle')}</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="flex h-11 items-center gap-2 rounded-lg bg-brand-500 px-5 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          <IconBase name="plus" size={18} /> {t('content.newTitle')}
        </button>
      </header>

      <DataTable columns={columns} data={titles} pageSize={10} />

      <ModalBase
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? t('content.editTitle') : t('content.createTitle')}
        size="lg"
      >
        <Formik
          initialValues={{
            name: editing?.name ?? '',
            type: (editing?.type ?? 'movie') as TitleType,
            genres: editing?.genres.join(', ') ?? '',
            year: editing?.year ?? new Date().getFullYear(),
            maturity: (editing?.maturity ?? '14') as Maturity,
            rating: editing?.rating ?? 7.5,
            runtime: editing?.runtime ?? 100,
            synopsis: editing?.synopsis ?? '',
            tagline: editing?.tagline ?? '',
            status: editing?.status ?? 'draft',
          }}
          validationSchema={schema}
          enableReinitialize
          onSubmit={(values) => {
            const input: NewTitleInput = {
              name: values.name,
              type: values.type,
              genres: values.genres.split(',').map((g) => g.trim()).filter(Boolean),
              year: Number(values.year),
              maturity: values.maturity,
              rating: Number(values.rating),
              runtime: Number(values.runtime),
              synopsis: values.synopsis,
              tagline: values.tagline,
              status: values.status as Title['status'],
            }
            if (editing) {
              updateTitle(editing.slug, {
                ...input,
                runtime: input.type === 'movie' ? input.runtime : undefined,
              })
              notify(t('content.updated'))
            } else {
              addTitle(input)
              notify(t('content.created'))
            }
            setModalOpen(false)
          }}
        >
          {({ values }) => (
            <Form className="space-y-4">
              <TextField label={t('content.form.name')} name="name" />
              <div className="grid gap-4 sm:grid-cols-2">
                <SelectField label={t('content.form.type')} name="type">
                  <option value="movie">{t('common.movie')}</option>
                  <option value="series">{t('common.series')}</option>
                </SelectField>
                <TextField label={t('content.form.genres')} name="genres" placeholder="acao, drama" />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <TextField label={t('content.form.year')} name="year" type="number" />
                <SelectField label={t('content.form.maturity')} name="maturity">
                  {MATURITIES.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </SelectField>
                <TextField label={t('content.form.rating')} name="rating" type="number" step="0.1" />
              </div>
              {values.type === 'movie' && (
                <TextField label={t('content.form.runtime')} name="runtime" type="number" />
              )}
              <TextField label={t('content.form.tagline')} name="tagline" />
              <TextAreaField label={t('content.form.synopsis')} name="synopsis" rows={3} />
              <SelectField label={t('content.form.status')} name="status">
                <option value="draft">{t('common.draft')}</option>
                <option value="published">{t('common.published')}</option>
              </SelectField>

              <div className="flex justify-end gap-2 border-t border-themed pt-4">
                <button type="button" onClick={() => setModalOpen(false)} className="h-10 rounded-lg border border-themed px-4 text-sm font-medium text-body hover:bg-gray-50 dark:hover:bg-gray-800">
                  {t('common.cancel')}
                </button>
                <button type="submit" className="h-10 rounded-lg bg-brand-500 px-5 text-sm font-semibold text-white hover:bg-brand-600">
                  {editing ? t('common.save') : t('common.create')}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </ModalBase>
    </div>
  )
}
