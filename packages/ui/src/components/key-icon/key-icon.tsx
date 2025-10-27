import { IconProps } from '@chakra-ui/react'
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

import type { KeyType } from '@roar/api'

export type KeyIconType = 'NORMAL' | 'QUARTZ' | 'DYNAMIC' | 'MASTER_CKEY' | 'SUBMASTER_CKEY' | 'CKEY' | KeyType

type KeyIconProps = {
  type?: KeyIconType
  bluetoothSupported?: boolean
  size?: number
} & IconProps

export const KeyIcon = ({ type, bluetoothSupported, size }: KeyIconProps) => {
  const baseSize = size ? size + (bluetoothSupported ? 2 : 0) : undefined

  const commonProps = {
    color: 'transparent',
    ...(baseSize && { w: baseSize, h: baseSize }),
    ...(bluetoothSupported && { mt: 1 }),
  }

  const renderIcon = () => {
    switch (type) {
      case 'MASTER_CKEY':
        return bluetoothSupported ? (
          <CKeyMasterBlIcon data-testid="c-key-master-bluetooth" aria-label="Master C-Key Bluetooth" {...commonProps} />
        ) : (
          <CKeyMasterIcon data-testid="c-key-master" aria-label="Master C-Key" {...commonProps} />
        )
      case 'CKEY':
        return bluetoothSupported ? (
          <CKeyBlIcon data-testid="c-key-bluetooth" aria-label="C-Key Bluetooth" {...commonProps} />
        ) : (
          <CKeyIcon data-testid="c-key" aria-label="C-Key" {...commonProps} />
        )
      case 'SUBMASTER_CKEY':
        return bluetoothSupported ? (
          <CKeyBlIcon data-testid="sub-master-key-bluetooth" aria-label="Submaster C-Key Bluetooth" {...commonProps} />
        ) : (
          <CKeyIcon data-testid="sub-master-key" aria-label="Submaster C-Key" {...commonProps} />
        )
      case 'NORMAL':
        return bluetoothSupported ? (
          <KeyNormalBlIcon data-testid="normal-key-bluetooth" aria-label="Normal Key Bluetooth" {...commonProps} />
        ) : (
          <KeyNormalIcon data-testid="normal-key" aria-label="Normal Key" {...commonProps} />
        )
      case 'QUARTZ':
        return bluetoothSupported ? (
          <KeyQuartzBlIcon data-testid="quartz-key-bluetooth" aria-label="Quartz Key Bluetooth" {...commonProps} />
        ) : (
          <KeyQuartzIcon data-testid="quartz-key" aria-label="Quartz Key" {...commonProps} />
        )
      case 'DYNAMIC':
        return bluetoothSupported ? (
          <KeyDynamicBlIcon data-testid="dynamic-key-bluetooth" aria-label="Dynamic Key Bluetooth" {...commonProps} />
        ) : (
          <KeyDynamicIcon data-testid="dynamic-key" aria-label="Dynamic Key" {...commonProps} />
        )
      case 'MECHANICAL':
        return <KeyUnknownIcon data-testid="mechanical-key" aria-label="Mechanical Key" {...commonProps} />
      default:
        return <KeyUnknownIcon data-testid="unknown-key" aria-label="Unknown Key" {...commonProps} />
    }
  }

  const icon = renderIcon()

  return icon
}
