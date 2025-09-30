import { useTranslation } from '@roar/locales'
import { Tabs } from '@roar/ui'

import { CylinderInformationTab, NotFound } from '@/components'

import { CylinderDetailsTabsSchema } from './cylinder-details-tabs.schema'

export const CylinderDetailsTabs = (): React.JSX.Element => {
  const { t } = useTranslation('cylinders')

  return (
    <Tabs tabs={CylinderDetailsTabsSchema(t)} defaultValue="0" mt={4} lazyMount unmountOnExit>
      <CylinderInformationTab />
      <NotFound />
      <NotFound />
      <NotFound />
      <NotFound />
    </Tabs>
  )
}
