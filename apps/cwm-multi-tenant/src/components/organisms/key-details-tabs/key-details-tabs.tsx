/* eslint-disable @typescript-eslint/no-explicit-any */
import { useTranslation } from '@roar/locales'
import { Box, Tabs } from '@roar/ui'
import { useParams } from 'react-router-dom'

import { KeyInformationTab } from '@/components'
import { useSingleKey } from '@/hooks'

import { KeyDetailsTabsSchema } from './key-details-tabs.schema.js'

export const KeyDetailsTabs = (): JSX.Element => {
  const { uuid } = useParams<{ uuid: string }>()
  if (!uuid) {
    return <div>Error: Key ID is required</div>
  }
  const { data, isPending } = useSingleKey({ uuid })
  const { t } = useTranslation('keys')

  if (isPending) {
    return <div>Loading...</div>
  }

  return (
    <Tabs tabs={KeyDetailsTabsSchema(t)} size="md" mt={4} variant="line" isLazy={true} lazyBehavior="unmount">
      <KeyInformationTab data={data as any} />
      <Box>Key Details</Box>
      <Box>Key Cylinders</Box>
    </Tabs>
  )
}
