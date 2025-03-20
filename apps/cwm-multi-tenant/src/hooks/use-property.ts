import { editProperty, fetchProperty, fetchPropertyList, PropertyDetailsUpdateRequest, resendEmail } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { useToast } from '@roar/ui'
import { getEditPropertyError } from '@roar/utils'
import { transformArrayToObject } from '@roar/utils'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useRecoilValue } from 'recoil'

import { searchFormState } from '@/store'

import { queryKeys } from './keys'

export const useProperty = ({
  limit,
  page,
  sortByFilter,
  sortOrderFilter,
  statusFilter,
}: {
  limit: number
  page: number
  sortByFilter: string
  sortOrderFilter: string
  statusFilter: string[]
}) => {
  const searchForm = useRecoilValue(searchFormState)

  const { data, error, isError, isSuccess, isPending } = useQuery({
    queryFn: () =>
      fetchPropertyList({
        limit,
        page,
        sortByFilter,
        sortOrderFilter,
        statusFilter,
        searchForm: transformArrayToObject(searchForm),
      }),
    queryKey: [queryKeys.PROPERTY_LIST, [page, limit, sortByFilter, sortOrderFilter, statusFilter, searchForm]],
    enabled: !!page && !!limit && !!sortByFilter && !!sortOrderFilter && !!statusFilter,
  })

  const count = data?.headers['x-total-count'] ?? 0

  return { data, error, status, isError, isSuccess, isPending, count }
}

export const useSingleProperty = ({
  uuid,
  refetchOnWindowFocus = true,
}: {
  uuid: string
  refetchOnWindowFocus?: boolean
}) => {
  const { data, error, status, isError, isSuccess, isPending, refetch } = useQuery({
    queryFn: () => fetchProperty({ uuid }),
    queryKey: [queryKeys.PROPERTY, uuid],
    refetchOnWindowFocus,
  })

  const etag = data?.headers.etag

  return { data, error, status, isError, isSuccess, isPending, etag, refetch }
}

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
  const toast = useToast()
  const { mutate, isPending } = useMutation({
    mutationFn: (data: PropertyDetailsUpdateRequest) => editProperty({ uuid, ifMatch, data }),
    onSuccess: () => {
      toast({
        title: t('editPropertyForm.success_title'),
        description: t('editPropertyForm.success_description'),
        status: 'success',
        duration: 5000,
        isClosable: true,
      })

      onSuccess()
    },
    onError: (error: { status: number }) => {
      const { title, description } = getEditPropertyError(error.status)

      toast({
        title,
        description,
        status: 'error',
        duration: 5000,
        isClosable: true,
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
  const toast = useToast()
  const { mutate, isPending } = useMutation({
    mutationFn: () => resendEmail({ uuid }),
    onError: () =>
      toast({
        title: t('error', { ns: 'translation' }),
        description: t('resend_email_error', { ns: 'properties' }),
        status: 'error',
        duration: 5000,
        isClosable: true,
      }),
    onSuccess: () =>
      toast({
        title: t('success', { ns: 'translation' }),
        description: t('resend_email_success', { ns: 'properties' }),
        status: 'success',
        duration: 5000,
        isClosable: true,
      }),
  })

  const handleResendEmail = () => mutate()

  return { handleResendEmail, isPending }
}
