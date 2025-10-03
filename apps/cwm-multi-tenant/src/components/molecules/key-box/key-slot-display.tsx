import { Flex, KeyIcon, Link } from '@roar/ui'

import type { KeyData } from './key-box.types'

import { hasKeyData, isCkeyType } from './key-box.helpers'
import { EmptySlotLocalPD } from './key-empty-slot'
import { KeyMarkingText } from './key-marking-text'

export const KeySlotDisplay = ({
  keyData,
  iconKey,
  isPending,
}: {
  keyData: KeyData
  iconKey: React.JSX.Element | null
  isPending: boolean
}) => {
  if (!hasKeyData(keyData)) {
    return <EmptySlotLocalPD isPending={isPending} />
  }

  return (
    <Flex alignItems="center" id={keyData?.uuid} pr={3}>
      <KeyIcon iconKey={iconKey} isPending={isPending} keyType={keyData?.type} />
      {keyData?.uuid && !isCkeyType(keyData?.type || '') ? (
        <Link focusRing="none" href={`/keys/${keyData?.uuid}`}>
          <KeyMarkingText keyData={keyData} />
        </Link>
      ) : (
        <KeyMarkingText keyData={keyData} />
      )}
    </Flex>
  )
}
