import { useTranslation } from '@roar/locales'
import { Tabs } from '@roar/ui'

import { KeyholderInformationTab, NotFound } from '@/components'
import { useTabsNavigation } from '@/hooks'

import { keyholderDetailsTabsSchema } from './keyholder-details-tabs.schema'

export const KeyholderDetailsTabs = () => {
  const { t } = useTranslation('keys')
  const { currentTab, handleTabChange } = useTabsNavigation('/_app/keyholders/$uuid', { defaultValue: '0' })

  return (
    <Tabs
      tabs={keyholderDetailsTabsSchema(t)}
      mt={4}
      lazyMount
      unmountOnExit
      value={currentTab}
      onValueChange={handleTabChange}
    >
      <KeyholderInformationTab />
      <NotFound />
      <NotFound />
      <NotFound />
      <NotFound />
    </Tabs>
  )
}
