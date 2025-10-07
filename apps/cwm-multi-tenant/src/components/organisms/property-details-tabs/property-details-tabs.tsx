import { useTranslation } from '@roar/locales'
import { Tabs } from '@roar/ui'
import { useAtomValue } from 'jotai'
import { useState } from 'react'

import { NotFound, PropertyCylindersTab, PropertyInformationEditTab, PropertyInformationTab } from '@/components'
import { useTabsNavigation } from '@/hooks'
import { singleProperty } from '@/store'

import { PropertyDetailsTabsSchema } from './property-details-tabs.schema'

export const PropertyDetailsTabs = () => {
  const { t } = useTranslation('properties')
  const [propertyEditMode, setPropertyEditMode] = useState(false)
  const { currentTab, handleTabChange } = useTabsNavigation({ defaultValue: '0' })
  const { managedBy } = useAtomValue(singleProperty)

  return (
    <Tabs
      tabs={PropertyDetailsTabsSchema(t, managedBy === 'TENANT')}
      mt={4}
      lazyMount
      unmountOnExit
      value={currentTab}
      onValueChange={handleTabChange}
    >
      {propertyEditMode ? (
        <PropertyInformationEditTab onEditExit={() => setPropertyEditMode(false)} />
      ) : (
        <PropertyInformationTab onEditEnter={() => setPropertyEditMode(true)} />
      )}
      <NotFound />
      <PropertyCylindersTab />
    </Tabs>
  )
}
