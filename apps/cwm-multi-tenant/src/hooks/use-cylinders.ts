import { CylinderDetailsUpdate, editCylinder, fetchCylinder, fetchCylinderList, shouldRetry } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { toaster } from '@roar/ui'
import { getEditCylinderError, transformArrayToObject } from '@roar/utils'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useAtomValue, useSetAtom } from 'jotai'

import { searchFormState, singleCylinder } from '@/store'

import { queryKeys } from './keys'

export const useCylinders = ({
  limit,
  page,
  sortByFilter,
  sortOrderFilter,
  statusFilter,
  propertyUuid,
}: {
  limit: number
  page: number
  sortByFilter: string
  sortOrderFilter: string
  statusFilter: string[]
  propertyUuid?: string
}) => {
  const searchForm = useAtomValue(searchFormState)

  const { data, error, isError, isSuccess, isPending } = useQuery({
    queryFn: () =>
      fetchCylinderList({
        limit,
        page,
        sortByFilter,
        sortOrderFilter,
        statusFilter,
        propertyUuid,
        searchForm: transformArrayToObject(searchForm),
      }),
    queryKey: [
      queryKeys.CYLINDERS_LIST,
      [page, limit, sortByFilter, sortOrderFilter, statusFilter, searchForm, propertyUuid],
    ],
    enabled: !!page && !!limit && !!statusFilter && !!sortByFilter && !!sortOrderFilter,
  })

  const count = data?.headers['x-total-count'] ?? 0

  return { data, error, isError, isSuccess, isPending, count }
}

export const useSingleCylinder = ({
  uuid,
  refetchOnWindowFocus = true,
}: {
  uuid: string
  refetchOnWindowFocus?: boolean
}) => {
  const setSingleCylinder = useSetAtom(singleCylinder)
  const { data, error, status, isError, isSuccess, isPending, refetch } = useQuery({
    queryFn: () => fetchCylinder({ uuid }),
    queryKey: [queryKeys.CYLINDER, uuid],
    refetchOnWindowFocus,
  })

  if (data && isSuccess) {
    setSingleCylinder(data)
  }

  const etag = data?.headers.etag

  return { data, error, status, isError, isSuccess, isPending, etag, refetch }
}

export const useEditCylinder = ({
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
  const { t } = useTranslation('cylinders')
  const { mutate, isPending } = useMutation({
    mutationFn: (data: CylinderDetailsUpdate) => editCylinder({ uuid, ifMatch, data }),
    retry: shouldRetry(2),
    onSuccess: () => {
      toaster.create({
        description: t('edit_cylinder_form.success_description'),
        type: 'success',
        meta: {
          closable: true,
        },
      })

      onSuccess()
    },
    onError: (error: { status: number }) => {
      const { description } = getEditCylinderError(error.status)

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

  const handleEditCylinder = (data: CylinderDetailsUpdate) => mutate(data)

  return { handleEditCylinder, isPending }
}
