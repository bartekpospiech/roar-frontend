import { KeyUnknownIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { IconButton } from '@roar/ui'
import { IconVariant } from '@roar/utils'

import { KEY_ICON_MAP } from './key-icon-map'

export const KeyIcon = ({
  iconKey,
  isPending,
  keyType,
  size = 'md',
}: {
  iconKey: IconVariant | null
  isPending: boolean
  keyType?: string
  size?: 'sm' | 'md'
}) => {
  const { t } = useTranslation('keys')

  return (
    <IconButton
      variant="plain"
      size={size}
      rounded="full"
      loading={isPending}
      icon={iconKey ? KEY_ICON_MAP[iconKey] : <KeyUnknownIcon w={10} h={10} mt={2} />}
      aria-label={t(keyType?.toLowerCase() || t('unknown_key'))}
    />
  )
}
