import {
  CKeyBlIcon,
  CKeyIcon,
  CKeyMasterBlIcon,
  CKeyMasterIcon,
  KeyDynamicBlIcon,
  KeyDynamicIcon,
  KeyNormalBlIcon,
  KeyNormalIcon,
  KeyQuartzBlIcon,
  KeyQuartzIcon,
  KeyUnknownIcon,
} from '@roar/icons'
import { useTranslation } from '@roar/locales'

import { IconButton } from '@roar/ui'

export type KeyType = 'NORMAL' | 'QUARTZ' | 'DYNAMIC' | 'MASTER_CKEY' | 'SUBMASTER_CKEY' | 'CKEY'

export type IconVariant =
  | 'CKeyBl'
  | 'CKey'
  | 'CKeyMasterBl'
  | 'CKeyMaster'
  | 'KeyDynamicBl'
  | 'KeyDynamic'
  | 'KeyQuartzBl'
  | 'KeyQuartz'
  | 'KeyNormalBl'
  | 'KeyNormal'

export const getIconKey = (
  type: KeyType | undefined,
  bluetoothSupported: boolean | undefined
): React.JSX.Element | null => {
  if (!type) {
    return null
  }

  switch (type) {
    case 'MASTER_CKEY':
      return bluetoothSupported ? (
        <CKeyMasterBlIcon color="transparent" data-testid="c-key-master-bluetooth" mt={2} w={10} h={10} />
      ) : (
        <CKeyMasterIcon color="transparent" data-testid="c-key-master" w={8} h={8} />
      )
    case 'CKEY':
      return bluetoothSupported ? (
        <CKeyBlIcon color="transparent" data-testid="c-key-bluetooth" mt={2} w={10} h={10} />
      ) : (
        <CKeyIcon color="transparent" data-testid="c-key" />
      )
    case 'SUBMASTER_CKEY':
      return bluetoothSupported ? (
        <CKeyBlIcon color="transparent" data-testid="sub-master-key-bluetooth" mt={2} w={10} h={10} />
      ) : (
        <CKeyIcon color="transparent" data-testid="sub-master-key" />
      )
    case 'NORMAL':
      return bluetoothSupported ? (
        <KeyNormalBlIcon color="transparent" data-testid="normal-key-bluetooth" mt={2} w={10} h={10} />
      ) : (
        <KeyNormalIcon color="transparent" data-testid="normal-key" />
      )
    case 'QUARTZ':
      return bluetoothSupported ? (
        <KeyQuartzBlIcon color="transparent" data-testid="quartz-key-bluetooth" mt={2} w={10} h={10} />
      ) : (
        <KeyQuartzIcon color="transparent" data-testid="quartz-key" />
      )
    case 'DYNAMIC':
      return bluetoothSupported ? (
        <KeyDynamicBlIcon color="transparent" data-testid="dynamic-key-bluetooth" mt={2} w={10} h={10} />
      ) : (
        <KeyDynamicIcon color="transparent" data-testid="dynamic-key" />
      )
    default:
      return <KeyUnknownIcon data-testid="unknown-key" w={10} h={10} mt={2} />
  }
}

export const KeyIcon = ({
  iconKey,
  isPending,
  keyType,
  size = 'md',
}: {
  iconKey: React.JSX.Element | null
  isPending: boolean
  keyType?: string
  size?: 'sm' | 'md'
}) => {
  const { t } = useTranslation('keys')

  return (
    <IconButton
      data-testid="key-icon"
      variant="plain"
      size={size}
      rounded="full"
      loading={isPending}
      icon={iconKey ? iconKey : <KeyUnknownIcon w={10} h={10} mt={2} />}
      aria-label={t(keyType?.toLowerCase() || t('unknown_key'))}
    />
  )
}
