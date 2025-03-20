import { useTranslation } from '@roar/locales'
import { Box, Spinner } from '@roar/ui'
import { useParams } from 'react-router-dom'

import { PropertyEditForm } from '@/components'
import { useEditProperty, useSingleProperty } from '@/hooks'

type PropertyInformationEditTabProps = {
  onEditExit: () => void
}

export const PropertyInformationEditTab = ({ onEditExit }: PropertyInformationEditTabProps): JSX.Element => {
  const { uuid } = useParams<{ uuid: string }>()
  const { t } = useTranslation()

  if (!uuid) {
    return <div>{t('missing_uuid_error')}</div>
  }

  const { data, isPending, etag, refetch } = useSingleProperty({ uuid, refetchOnWindowFocus: false })

  if (isPending || !data || !etag) {
    return (
      <Box mt={10} ml={10}>
        <Spinner size="xs" />
      </Box>
    )
  }

  const { handleEditProperty, isPending: isEditPropertyPending } = useEditProperty({
    uuid,
    ifMatch: etag,
    onSuccess: onEditExit,
    onRevalidate: refetch,
  })

  return (
    <PropertyEditForm
      onEditExit={onEditExit}
      onSubmit={handleEditProperty}
      isPending={isEditPropertyPending}
      data={data}
    />
  )
}
