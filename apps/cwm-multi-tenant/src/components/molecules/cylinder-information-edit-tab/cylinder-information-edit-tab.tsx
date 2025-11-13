import { singleCylinderQuery } from '@roar/api'
import { useSuspenseQuery } from '@tanstack/react-query'
import { useParams } from '@tanstack/react-router'

import { CylinderEditForm } from '@/components'
import { useEditCylinder } from '@/hooks'

type CylinderInformationEditTabProps = {
  onEditExit: () => void
}

export const CylinderInformationEditTab = ({ onEditExit }: CylinderInformationEditTabProps) => {
  const { uuid } = useParams({ from: '/_app/cylinders/$uuid' })

  const { data, refetch } = useSuspenseQuery({
    ...singleCylinderQuery(uuid),
    refetchOnWindowFocus: false,
  })
  const { etag } = data.headers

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
