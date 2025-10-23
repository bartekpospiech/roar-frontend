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
}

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
          <CKeyMasterBlIcon data-testid="c-key-master-bluetooth" {...commonProps} />
        ) : (
          <CKeyMasterIcon data-testid="c-key-master" {...commonProps} />
        )
      case 'CKEY':
        return bluetoothSupported ? (
          <CKeyBlIcon data-testid="c-key-bluetooth" {...commonProps} />
        ) : (
          <CKeyIcon data-testid="c-key-bluetooth" {...commonProps} />
        )
      case 'SUBMASTER_CKEY':
        return bluetoothSupported ? (
          <CKeyBlIcon data-testid="sub-master-key-bluetooth" {...commonProps} />
        ) : (
          <CKeyIcon data-testid="sub-master-key" {...commonProps} />
        )
      case 'NORMAL':
        return bluetoothSupported ? (
          <KeyNormalBlIcon data-testid="normal-key-bluetooth" {...commonProps} />
        ) : (
          <KeyNormalIcon data-testid="normal-key" {...commonProps} />
        )
      case 'QUARTZ':
        return bluetoothSupported ? (
          <KeyQuartzBlIcon data-testid="quartz-key-bluetooth" {...commonProps} />
        ) : (
          <KeyQuartzIcon data-testid="quartz-key" {...commonProps} />
        )
      case 'DYNAMIC':
        return bluetoothSupported ? (
          <KeyDynamicBlIcon data-testid="dynamic-key-bluetooth" {...commonProps} />
        ) : (
          <KeyDynamicIcon data-testid="dynamic-key" {...commonProps} />
        )
      case 'MECHANICAL':
        return <KeyUnknownIcon data-testid="mechanical-key" {...commonProps} />
      default:
        return <KeyUnknownIcon data-testid="unknown-key" {...commonProps} />
    }
  }

  const icon = renderIcon()

  return icon
}
