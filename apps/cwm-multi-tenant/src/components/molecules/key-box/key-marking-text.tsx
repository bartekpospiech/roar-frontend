import { KeyInLocalPd } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Text } from '@roar/ui'

import { isSuccessKey } from './key-box.helpers'

export const KeyMarkingText = ({ keyData }: { keyData: KeyInLocalPd }) => {
  const { t } = useTranslation()

  return (
    <Text fontSize="sm" fontWeight="semibold" ml={3} truncate lineClamp={1} maxW="140px" data-testid="key-marking-text">
      {isSuccessKey(keyData) ? keyData?.marking : t('unknown')}
    </Text>
  )
}
