import { fetchProperty, fetchPropertyList, resendEmail } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { useToast } from '@roar/ui'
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

export const useSingleProperty = ({ uuid }: { uuid: string }) => {
  const { data, error, status, isError, isSuccess, isPending } = useQuery({
    queryFn: () => fetchProperty({ uuid }),
    queryKey: [queryKeys.PROPERTY, uuid],
  })

  return { data, error, status, isError, isSuccess, isPending }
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
