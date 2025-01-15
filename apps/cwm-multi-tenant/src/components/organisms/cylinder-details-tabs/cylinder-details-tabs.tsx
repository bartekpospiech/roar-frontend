import { CylinderDetails } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Tabs } from '@roar/ui'
import { useParams } from 'react-router-dom'

import {
  CylinderAccessesTab,
  CylinderAuditTrailTab,
  CylinderEventsTab,
  CylinderInformationTab,
  CylinderUpdateHistoryTab,
} from '@/components'
import { useSingleCylinder } from '@/hooks'

import { CylinderDetailsTabsSchema } from './cylinder-details-tabs.schema'

export const CylinderDetailsTabs = (): JSX.Element => {
  const { uuid } = useParams<{ uuid: string }>()
  if (!uuid) {
    return <div>Error: Cylinder UUID is required</div>
  }
  const { data, isPending } = useSingleCylinder({ uuid })

  const { t } = useTranslation('cylinders')

  if (isPending) {
    return <div>Loading...</div>
  }

  return (
    <Tabs tabs={CylinderDetailsTabsSchema(t)} size="md" mt={4} variant="line" isLazy={true} lazyBehavior="unmount">
      <CylinderInformationTab data={data as CylinderDetails} />
      <CylinderAccessesTab />
      <CylinderUpdateHistoryTab />
      <CylinderAuditTrailTab />
      <CylinderEventsTab />
    </Tabs>
  )
}
