import { KeyInLocalPd } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Flex, IconButton, KeyIcon, Link } from '@roar/ui'

import { hasKeyData, isCkeyType } from './key-box.helpers'
import { EmptySlotLocalPD } from './key-empty-slot'
import { KeyMarkingText } from './key-marking-text'

export const KeySlotDisplay = ({ keyData, isPending }: { keyData?: KeyInLocalPd; isPending: boolean }) => {
  const { t } = useTranslation('keys')
  if (!hasKeyData(keyData)) {
    return <EmptySlotLocalPD isPending={isPending} />
  }

  return (
    <Flex alignItems="center" id={keyData?.uuid} pr={3}>
      <IconButton
        data-testid="key-icon"
        variant="plain"
        rounded="full"
        size="md"
        loading={isPending}
        mt={keyData?.bluetoothSupported ? 2 : 0}
        icon={<KeyIcon type={keyData?.type} bluetoothSupported={keyData?.bluetoothSupported} />}
        aria-label={t(keyData?.type?.toLowerCase() || 'unknown_key')}
      />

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
