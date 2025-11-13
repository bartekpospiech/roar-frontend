import { CylinderDetailsUpdate, editCylinder, shouldRetry } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { toaster } from '@roar/ui'
import { getEditCylinderError } from '@roar/utils'
import { useMutation } from '@tanstack/react-query'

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
