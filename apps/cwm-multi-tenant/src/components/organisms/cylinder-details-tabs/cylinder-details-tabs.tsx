import { useTranslation } from '@roar/locales'
import { Tabs } from '@roar/ui'
import { useState } from 'react'

import { CylinderInformationEditTab, CylinderInformationTab, NotFound } from '@/components'
import { useTabsNavigation } from '@/hooks'

import { CylinderDetailsTabsSchema } from './cylinder-details-tabs.schema'

export const CylinderDetailsTabs = () => {
  const { t } = useTranslation('cylinders')
  const [informationEditMode, setInformationEditMode] = useState(false)
  const { currentTab, handleTabChange } = useTabsNavigation('/_app/cylinders/$uuid', { defaultValue: '0' })

  return (
    <Tabs
      tabs={CylinderDetailsTabsSchema(t)}
      defaultValue="0"
      mt={4}
      lazyMount
      unmountOnExit
      value={currentTab}
      onValueChange={handleTabChange}
    >
      {informationEditMode ? (
        <CylinderInformationEditTab onEditExit={() => setInformationEditMode(false)} />
      ) : (
        <CylinderInformationTab onEnterClick={() => setInformationEditMode(true)} />
      )}
      <NotFound />
      <NotFound />
      <NotFound />
      <NotFound />
    </Tabs>
  )
}
