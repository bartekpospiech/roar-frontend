import {
  activateMobileManager,
  deactivateMobileManager,
  editProperty,
  PropertyDetailsUpdateRequest,
  resendEmail,
  shouldRetry,
} from '@roar/api'
import { useTranslation } from '@roar/locales'
import { toaster } from '@roar/ui'
import { getActivateMobileManagerError, getDeactivateMobileManagerError, getEditPropertyError } from '@roar/utils'
import { useMutation } from '@tanstack/react-query'

export const useEditProperty = ({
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
  const { t } = useTranslation('properties')
  const { mutate, isPending } = useMutation({
    retry: shouldRetry(2),
    mutationFn: (data: PropertyDetailsUpdateRequest) => editProperty({ uuid, ifMatch, data }),
    onSuccess: () => {
      toaster.create({
        description: t('editPropertyForm.success_description'),
        type: 'success',
        meta: {
          closable: true,
        },
      })

      onSuccess()
    },
    onError: (error: { status: number }) => {
      const { description } = getEditPropertyError(error.status)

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

  const handleEditProperty = (data: PropertyDetailsUpdateRequest) => mutate(data)

  return { handleEditProperty, isPending }
}

export const useResendEmail = ({ uuid }: { uuid: string }) => {
  const { t } = useTranslation(['properties', 'translation'])
  const { mutate, isPending } = useMutation({
    retry: shouldRetry(2),
    mutationFn: (tenant_id: string) => resendEmail({ uuid, tenant_id }),
    onError: () => {
      toaster.create({
        description: t('resend_email_error', { ns: 'properties' }),
        type: 'error',
        duration: 5000,
        meta: {
          closable: true,
        },
      })
    },
    onSuccess: () => {
      toaster.create({
        description: t('resend_email_success', { ns: 'properties' }),
        type: 'success',
        duration: 5000,
        meta: {
          closable: true,
        },
      })
    },
  })

  return { handleResendEmail: mutate, isPending }
}

export const useActivateMobileManager = ({
  uuid,
  onSuccess,
  onUnknownError,
}: {
  uuid: string
  onSuccess: () => void
  onUnknownError: () => void
}) => {
  const { t } = useTranslation(['properties', 'translation'])
  const { mutate, isPending } = useMutation({
    retry: shouldRetry(2),
    mutationFn: () => activateMobileManager({ uuid }),
    onError: (error: { status: number }) => {
      const { description } = getActivateMobileManagerError()

      toaster.create({
        description,
        type: 'error',
        duration: 5000,
        meta: {
          closable: true,
        },
      })

      if (error.status) {
        onUnknownError()
      }
    },
    onSuccess: () => {
      toaster.create({
        description: t('activateMobileManager.success_description'),
        type: 'success',
        duration: 5000,
        meta: {
          closable: true,
        },
      })

      onSuccess()
    },
  })

  const handleActivateMobileManager = () => mutate()

  return { handleActivateMobileManager, isPending }
}

export const useDeactivateMobileManager = ({
  uuid,
  onSuccess,
  onError,
}: {
  uuid: string
  onSuccess: () => void
  onError: () => void
}) => {
  const { t } = useTranslation(['properties', 'translation'])
  const { mutate, isPending } = useMutation({
    retry: shouldRetry(2),
    mutationFn: (tenant_id: string) => deactivateMobileManager({ uuid, tenant_id }),
    onError: (error: { status: number }) => {
      const { description } = getDeactivateMobileManagerError(error.status)

      toaster.create({
        description,
        type: 'error',
        duration: 5000,
        meta: {
          closable: true,
        },
      })

      onError()
    },
    onSuccess: () => {
      toaster.create({
        description: t('deactivateMobileManager.success_description'),
        type: 'success',
        duration: 5000,
        meta: {
          closable: true,
        },
      })

      onSuccess()
    },
  })

  return { handleDeactivateMobileManager: mutate, isPending }
}
