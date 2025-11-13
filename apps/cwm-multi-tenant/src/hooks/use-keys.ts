import { editKey, KeyUpdate, reportKeyBroken, reportKeyFound, shouldRetry } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { toaster } from '@roar/ui'
import { getEditKeyError, getReportKeyBrokenError, getReportKeyFoundError } from '@roar/utils'
import { useMutation } from '@tanstack/react-query'

export const useEditKey = ({
  uuid,
  ifMatch,
  onSuccess,
  onRevalidate,
}: {
  uuid: string
  ifMatch: string
  onSuccess: () => void
  onRevalidate: () => void
}) => {
  const { t } = useTranslation(['keys', 'translation'])
  const { mutate, isPending } = useMutation({
    mutationFn: (data: KeyUpdate) => editKey({ uuid, ifMatch, data }),
    retry: shouldRetry(2),
    onSuccess: () => {
      toaster.create({
        description: t('edit_key_form.success_description'),
        type: 'success',
        meta: {
          closable: true,
        },
      })

      onSuccess()
    },
    onError: (error: { status: number }) => {
      const { description } = getEditKeyError(error.status)

      toaster.create({
        description,
        type: 'error',
        meta: {
          closable: true,
        },
      })

      if (error.status === 412) {
        onRevalidate()
      }
    },
  })

  const handleEditKey = (data: KeyUpdate) => mutate(data)

  return { handleEditKey, isPending }
}

export const useReportKeyFound = ({
  uuid,
  ifMatch,
  onSuccess,
  onError,
  onAlreadyModified,
}: {
  uuid: string
  ifMatch: string
  onSuccess: () => void
  onError: () => void
  onAlreadyModified: () => void
}) => {
  const { t } = useTranslation('keys')
  const { mutate, isPending } = useMutation({
    mutationFn: () => reportKeyFound({ uuid, ifMatch }),
    retry: shouldRetry(2),
    onSuccess: () => {
      toaster.create({
        description: t('report_key_found.success_description'),
        type: 'success',
        meta: {
          closable: true,
        },
      })

      onSuccess()
    },
    onError: (error: { status: number }) => {
      const { description } = getReportKeyFoundError(error.status)
      toaster.create({
        description,
        type: 'error',
        meta: {
          closable: true,
        },
      })

      if (error.status === 412) {
        onAlreadyModified()
      } else {
        onError()
      }
    },
  })

  const handleReportKeyFound = () => mutate()

  return { handleReportKeyFound, isPending }
}

export const useReportKeyBroken = ({
  uuid,
  ifMatch,
  onSuccess,
  onError,
  onAlreadyModified,
}: {
  uuid: string
  ifMatch: string
  onSuccess: () => void
  onError: () => void
  onAlreadyModified: () => void
}) => {
  const { t } = useTranslation('keys')
  const { mutate, isPending } = useMutation({
    mutationFn: () => reportKeyBroken({ uuid, ifMatch }),
    retry: shouldRetry(2),
    onSuccess: () => {
      toaster.create({
        description: t('report_key_broken.success_description'),
        type: 'success',
        meta: {
          closable: true,
        },
      })

      onSuccess()
    },
    onError: (error: { status: number }) => {
      const { description } = getReportKeyBrokenError(error.status)
      toaster.create({
        description,
        type: 'error',
        meta: {
          closable: true,
        },
      })

      if (error.status === 412) {
        onAlreadyModified()
      } else {
        onError()
      }
    },
  })

  const handleReportKeyBroken = () => mutate()

  return { handleReportKeyBroken, isPending }
}
