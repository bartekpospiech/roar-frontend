import { useTranslation } from '@roar/locales'
import { Flex, Text } from '@roar/ui'
import { formatDate } from '@roar/utils'

import { BATTERY_ICON_MAP } from './battery-icon-map'

type ExtendedKeyInfoProps = {
  extendedInfo: {
    batteryLevel?: string
    timeInKey?: string
    firmwareVersion?: string
    expectedFirmwareVersion?: string
  }
}

export const ExtendedKeyInfo = ({ extendedInfo }: ExtendedKeyInfoProps) => {
  const { t } = useTranslation('keys')

  return (
    <Flex direction="column" mb={4}>
      <Flex gap={8} direction="row">
        {extendedInfo.batteryLevel && (
          <Flex py={4} px={2} minW="170px" alignItems="center" pl={4}>
            {BATTERY_ICON_MAP[extendedInfo?.batteryLevel]}
            <Flex direction="column" pl={1}>
              <Text fontSize="sm" fontWeight="bold">
                {t('battery_status')}
              </Text>
              <Text fontSize="sm" data-testid="key-battery-level">
                {t(`battery_level.${extendedInfo.batteryLevel?.toLowerCase()}`)}
              </Text>
            </Flex>
          </Flex>
        )}
        {extendedInfo.timeInKey && (
          <Flex py={4} px={2} direction="column">
            <Text fontSize="sm" fontWeight="bold">
              {t('time_in_key')}
            </Text>
            <Text fontSize="sm" data-testid="time-in-key">
              {formatDate(extendedInfo.timeInKey)}
            </Text>
          </Flex>
        )}
      </Flex>
      <Flex gap={8} direction="row">
        {extendedInfo.firmwareVersion && (
          <Flex py={4} pl={12} direction="column" minW="170px">
            <Text fontSize="sm" fontWeight="bold" pl={3}>
              {t('firmware')}
            </Text>
            <Text fontSize="sm" pl={3} data-testid="firmware-version">
              {extendedInfo.firmwareVersion}
            </Text>
          </Flex>
        )}
        {extendedInfo.expectedFirmwareVersion && (
          <Flex py={4} px={2} direction="column">
            <Text fontSize="sm" fontWeight="bold">
              {t('expected_firmware')}
            </Text>
            <Text fontSize="sm" data-testid="firmware-version-expected">
              {extendedInfo.expectedFirmwareVersion}
            </Text>
          </Flex>
        )}
      </Flex>
    </Flex>
  )
}
