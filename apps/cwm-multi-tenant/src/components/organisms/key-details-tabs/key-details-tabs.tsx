import { useTranslation } from '@roar/locales'
import { Tabs } from '@roar/ui'

import { KeyInformationTab, NotFound } from '@/components'

import { KeyDetailsTabsSchema } from './key-details-tabs.schema'

export const KeyDetailsTabs = (): JSX.Element => {
  const { t } = useTranslation('keys')
  return (
    <Tabs tabs={KeyDetailsTabsSchema(t)} size="md" mt={4} variant="line" isLazy={true} lazyBehavior="unmount">
      <KeyInformationTab />
      <NotFound />
      <NotFound />
      <NotFound />
      <NotFound />
    </Tabs>
  )
}
