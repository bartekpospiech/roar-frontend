import { useTranslation } from '@roar/locales'
import { Tabs } from '@roar/ui'
import { useParams } from 'react-router-dom'

import { PropertyCylindersTab, PropertyEventsTab, PropertyInformationTab, PropertyKeysTab } from '@/components'
import { useSingleProperty } from '@/hooks'

import { PropertyDetailsTabsSchema } from './property-details-tabs.schema'

export const PropertyDetailsTabs = (): JSX.Element => {
  const { id } = useParams()
  const { data, isPending } = useSingleProperty({ id })
  const { t } = useTranslation()

  if (isPending) {
    return <div>Loading...</div>
  }

  return (
    <Tabs tabs={PropertyDetailsTabsSchema(t)} size="md" mt={8} variant="line" isLazy={true} lazyBehavior="unmount">
      <PropertyInformationTab data={data as any} />
      <PropertyKeysTab />
      <PropertyCylindersTab />
      <PropertyEventsTab />
    </Tabs>
  )
}
