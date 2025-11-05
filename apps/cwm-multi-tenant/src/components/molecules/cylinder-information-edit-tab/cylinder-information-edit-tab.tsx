import { useTranslation } from '@roar/locales'
import { Box, Spinner } from '@roar/ui'
import { useParams } from '@tanstack/react-router'

import { CylinderEditForm } from '@/components'
import { useEditCylinder, useSingleCylinder } from '@/hooks'

type CylinderInformationEditTabProps = {
  onEditExit: () => void
}

export const CylinderInformationEditTab = ({ onEditExit }: CylinderInformationEditTabProps) => {
  const { uuid } = useParams<{ uuid: string }>()
  const { t } = useTranslation('cylinders')

  if (!uuid) {
    return <div>{t('missing_uuid_error')}</div>
  }

  const { data, isPending, etag, refetch } = useSingleCylinder({ uuid, refetchOnWindowFocus: false })

  if (isPending || !data || !etag) {
    return (
      <Box mt={10} ml={10}>
        <Spinner size="xs" />
      </Box>
    )
  }

  const { handleEditCylinder, isPending: isEditCylinderPending } = useEditCylinder({
    uuid,
    ifMatch: etag,
    onSuccess: onEditExit,
    onRevalidate: refetch,
  })

  return (
    <CylinderEditForm
      onEditExit={onEditExit}
      onSubmit={handleEditCylinder}
      isPending={isEditCylinderPending}
      data={data}
    />
  )
}
