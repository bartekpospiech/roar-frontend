import { useTranslation } from '@roar/locales'
import { Tabs } from '@roar/ui'

import { PropertyCylindersTab, PropertyInformationTab, PropertyKeysTab } from '@/components'

import { PropertyDetailsTabsSchema } from './property-details-tabs.schema'

export const PropertyDetailsTabs = (): JSX.Element => {
  const { t } = useTranslation('properties')

  return (
    <Tabs tabs={PropertyDetailsTabsSchema(t)} size="md" mt={4} variant="line" isLazy={true} lazyBehavior="unmount">
      <PropertyInformationTab />
      <PropertyKeysTab />
      <PropertyCylindersTab />
    </Tabs>
  )
}
