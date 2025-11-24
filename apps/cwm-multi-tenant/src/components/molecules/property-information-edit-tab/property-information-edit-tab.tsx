import { singlePropertyQuery } from '@roar/api'
import { useSuspenseQuery } from '@tanstack/react-query'
import { useParams } from '@tanstack/react-router'

import { PropertyEditForm } from '@/components'
import { useEditProperty } from '@/hooks'

type PropertyInformationEditTabProps = {
  onEditExit: () => void
}

export const PropertyInformationEditTab = ({ onEditExit }: PropertyInformationEditTabProps) => {
  const { uuid } = useParams({ from: '/_app/properties/$uuid' })

  const { data, refetch } = useSuspenseQuery({
    ...singlePropertyQuery(uuid),
    refetchOnWindowFocus: false,
  })

  const { etag } = data.headers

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
