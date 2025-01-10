/* eslint-disable @typescript-eslint/no-explicit-any */
import { useTranslation } from '@roar/locales'
import { Tabs } from '@roar/ui'
import { useParams } from 'react-router-dom'

import { PropertyCylindersTab, PropertyInformationTab, PropertyKeysTab } from '@/components'
import { useSingleProperty } from '@/hooks'

import { PropertyDetailsTabsSchema } from './property-details-tabs.schema'

export const PropertyDetailsTabs = (): JSX.Element => {
  const { uuid } = useParams<{ uuid: string }>()
  if (!uuid) {
    return <div>Error: Property UUID is required</div>
  }
  const { data, isPending } = useSingleProperty({ uuid })
  const { t } = useTranslation('properties')

  if (isPending) {
    return <div>Loading...</div>
  }

  return (
    <Tabs tabs={PropertyDetailsTabsSchema(t)} size="md" mt={4} variant="line" isLazy={true} lazyBehavior="unmount">
      <PropertyInformationTab data={data as any} />
      <PropertyKeysTab />
      <PropertyCylindersTab />
    </Tabs>
  )
}
