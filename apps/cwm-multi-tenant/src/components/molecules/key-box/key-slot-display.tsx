import { Flex, Link } from '@roar/ui'
import { IconVariant } from '@roar/utils'

import type { KeyData } from './key-box.types'

import { hasKeyData, isCkeyType } from './key-box.helpers'
import { EmptySlotLocalPD } from './key-empty-slot'
import { KeyIcon } from './key-icon'
import { KeyMarkingText } from './key-marking-text'

export const KeySlotDisplay = ({
  keyData,
  iconKey,
  isPending,
  slot,
}: {
  keyData: KeyData
  iconKey: IconVariant | null
  isPending: boolean
  slot: 'key1' | 'key2'
}) => {
  const isCkeyRight = slot === 'key2' && isCkeyType(keyData?.type || '')

  if (!hasKeyData(keyData)) {
    return <EmptySlotLocalPD isPending={isPending} />
  }

  return (
    <Flex alignItems="center" id={keyData?.uuid} pr={3}>
      <KeyIcon iconKey={iconKey} isPending={isPending} keyType={keyData?.type} />
      {keyData?.uuid && !isCkeyRight ? (
        <Link focusRing="none" href={`/keys/${keyData?.uuid}`}>
          <KeyMarkingText keyData={keyData} />
        </Link>
      ) : (
        <KeyMarkingText keyData={keyData} />
      )}
    </Flex>
  )
}
