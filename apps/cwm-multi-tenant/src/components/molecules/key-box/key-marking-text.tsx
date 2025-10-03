import { useTranslation } from '@roar/locales'
import { Text } from '@roar/ui'

import type { KeyData } from './key-box.types'

import { isSuccessKey } from './key-box.helpers'

export const KeyMarkingText = ({ keyData }: { keyData: KeyData }) => {
  const { t } = useTranslation('keys')

  return (
    <Text fontSize="sm" fontWeight="semibold" ml={3} truncate lineClamp={1} maxW="140px" data-testid="key-marking-text">
      {isSuccessKey(keyData) ? keyData?.marking : t('unknown')}
    </Text>
  )
}
