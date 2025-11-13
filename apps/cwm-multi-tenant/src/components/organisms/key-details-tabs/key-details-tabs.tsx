import { useTranslation } from '@roar/locales'
import { Tabs } from '@roar/ui'

import { KeyInformationTab, NotFound } from '@/components'
import { useTabsNavigation } from '@/hooks'

import { KeyDetailsTabsSchema } from './key-details-tabs.schema'

export const KeyDetailsTabs = () => {
  const { t } = useTranslation('keys')
  const { currentTab, handleTabChange } = useTabsNavigation('/_app/keys/$uuid', { defaultValue: '0' })

  return (
    <Tabs
      tabs={KeyDetailsTabsSchema(t)}
      mt={4}
      lazyMount
      unmountOnExit
      value={currentTab}
      onValueChange={handleTabChange}
    >
      <KeyInformationTab />
      <NotFound />
      <NotFound />
      <NotFound />
      <NotFound />
    </Tabs>
  )
}
