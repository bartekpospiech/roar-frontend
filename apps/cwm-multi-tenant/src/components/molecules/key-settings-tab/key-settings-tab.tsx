import { useTranslation } from '@roar/locales'
import { Card, Flex, Stack, Text } from '@roar/ui'

import type { SystemSettings } from '@roar/api'

type KeySettingsTabProps = {
  data: SystemSettings['keySettings']
}

type ValidityType = 'ALWAYS' | 'DATES' | 'NEVER'

export const KeySettingsTab = ({ data }: KeySettingsTabProps): React.JSX.Element => {
  const { t } = useTranslation('settings')
  const validityTextMap: Record<ValidityType, string> = {
    ALWAYS: t('system_settings.validity_always'),
    DATES: t('system_settings.validity_dates'),
    NEVER: t('system_settings.validity_never'),
  }
  return (
    <Card height="auto">
      <Stack gap={6} w="full">
        <Flex align="center">
          <Flex flex="1">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.time_until_hand_in')}
            </Text>
          </Flex>
          <Flex flex="3">
            <Text fontSize="sm">
              {data?.defaultHandOutDays} {t('days')}
            </Text>
          </Flex>
        </Flex>
        <Flex align="center">
          <Flex flex="1">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.validity_settings')}
            </Text>
          </Flex>
          <Flex flex="3">
            <Text fontSize="sm">{validityTextMap[data?.validityType as ValidityType]}</Text>
          </Flex>
        </Flex>
        <Flex align="start">
          <Flex flex="1">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.validity_time')}
            </Text>
          </Flex>
          <Flex flex="3">
            <Text fontSize="sm">
              {data?.maxValidityDays} {t('days')}
            </Text>
          </Flex>
        </Flex>
      </Stack>
    </Card>
  )
}
