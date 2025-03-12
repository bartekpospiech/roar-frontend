import { useTranslation } from '@roar/locales'
import { Tabs } from '@roar/ui'
import { useState } from 'react'

import { PropertyCylindersTab, PropertyInformationEditTab, PropertyInformationTab, PropertyKeysTab } from '@/components'

import { PropertyDetailsTabsSchema } from './property-details-tabs.schema'

export const PropertyDetailsTabs = (): JSX.Element => {
  const { t } = useTranslation('properties')
  const [propertyEditMode, setPropertyEditMode] = useState(false)

  return (
    <Tabs tabs={PropertyDetailsTabsSchema(t)} size="md" mt={4} variant="line" isLazy={true} lazyBehavior="unmount">
      {propertyEditMode ? (
        <PropertyInformationEditTab onEditExit={() => setPropertyEditMode(false)} />
      ) : (
        <PropertyInformationTab onEditEnter={() => setPropertyEditMode(true)} />
      )}
      <PropertyKeysTab />
      <PropertyCylindersTab />
    </Tabs>
  )
}
