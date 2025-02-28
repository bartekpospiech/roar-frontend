import { useTranslation } from '@roar/locales'
import { Tabs } from '@roar/ui'

import {
  CylinderAccessesTab,
  CylinderAuditTrailTab,
  CylinderEventsTab,
  CylinderInformationTab,
  CylinderUpdateHistoryTab,
} from '@/components'

import { CylinderDetailsTabsSchema } from './cylinder-details-tabs.schema'

export const CylinderDetailsTabs = (): JSX.Element => {
  const { t } = useTranslation('cylinders')

  return (
    <Tabs tabs={CylinderDetailsTabsSchema(t)} size="md" mt={4} variant="line" isLazy={true} lazyBehavior="unmount">
      <CylinderInformationTab />
      <CylinderAccessesTab />
      <CylinderUpdateHistoryTab />
      <CylinderAuditTrailTab />
      <CylinderEventsTab />
    </Tabs>
  )
}
