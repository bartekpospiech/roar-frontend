import { KeyInLocalPd } from '@roar/api'
import { ChevronDownIcon, ErrorAlertIcon, RefreshIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Alert, Box, Button, Flex, IconButton, Popover, Separator, Stack, Text } from '@roar/ui'
import { getIconKey } from '@roar/utils'

import { useGetLocalPDExtendedInfo, useInitiateLocalPDExtendedInfo, useLocalPD } from '@/hooks'

import { ExtendedKeyInfo } from './extended-key-info'
import { hasKeyData, isCkeyType, isSuccessKey, isUnknownKey } from './key-box.helpers'
import { Views } from './key-box.schema'
import { EmptySlotLocalPD } from './key-empty-slot'
import { KeyIcon } from './key-icon'
import { KeySlotDisplay } from './key-slot-display'
import { RefreshButton } from './refresh-button'

export const KeyBox = (): JSX.Element => {
  const { t } = useTranslation('keys')
  const { data, isPending, refetch: refetchBasicInfo } = useLocalPD()
  const { mutate: initiateExtendedInfo, isPending: isInitiating } = useInitiateLocalPDExtendedInfo()
  const { data: extendedInfo, isPending: isPendingExtended } = useGetLocalPDExtendedInfo()

  const iconKey1 = getIconKey(data?.key1?.type, data?.key1?.bluetoothSupported)
  const iconKey2 = getIconKey(data?.key2?.type, data?.key2?.bluetoothSupported)

  const canGetExtendedInfo = !isUnknownKey(data?.key2) && isCkeyType(data?.key1?.type || '')

  const handleRefresh = () => {
    initiateExtendedInfo()
  }

  const handleQuickRefresh = () => {
    refetchBasicInfo()
  }

  const hasFirmwareMismatch = extendedInfo?.firmwareVersion !== extendedInfo?.expectedFirmwareVersion

  return (
    <Flex px={8} gap={6} data-testid={Views.KEY_BOX} alignItems="center">
      <KeySlotDisplay keyData={data?.key1 as KeyInLocalPd} iconKey={iconKey1} isPending={isPending} slot="key1" />
      <KeySlotDisplay keyData={data?.key2 as KeyInLocalPd} iconKey={iconKey2} isPending={isPending} slot="key2" />

      <Popover
        buttonTrigger={
          <Box>
            <Button variant="ghost">
              <ChevronDownIcon fill="primary.light" mt={2} />
            </Button>
          </Box>
        }
        positioning={{ placement: 'bottom-end' }}
        lazyLoad
      >
        <Stack>
          <Box>
            <Text fontSize="xs" color="blackAlpha.700">
              {t('c_key_slot')}
            </Text>
            {hasKeyData(data?.key1) ? (
              <Flex gap={8} direction="row">
                <Flex py={4} px={2} minW="170px">
                  <KeyIcon iconKey={iconKey1} isPending={isPending} keyType={data?.key1?.type} />
                  <Flex direction="column" ml={3}>
                    <Text fontSize="sm" fontWeight="bold">
                      {t('marking')}
                    </Text>
                    <Text fontSize="sm" truncate lineClamp={1} maxW="140px">
                      {!isUnknownKey(data?.key1) ? data?.key1?.marking : t('unknown_key')}
                    </Text>
                  </Flex>
                </Flex>
                <Flex direction="column" py={4} px={2}>
                  <Text fontSize="sm" fontWeight="bold">
                    {t('name')}
                  </Text>
                  <Text fontSize="sm" truncate lineClamp={1} maxW="140px">
                    {!isUnknownKey(data?.key1) ? data?.key1?.name : t('unknown_key')}
                  </Text>
                </Flex>
              </Flex>
            ) : (
              <EmptySlotLocalPD isPending={isPending} variant="extended" />
            )}
          </Box>
          <Separator />
          <Box>
            <Text fontSize="xs" color="blackAlpha.700">
              {t('key_slot')}
            </Text>
            {hasKeyData(data?.key2) ? (
              <>
                {hasFirmwareMismatch && (
                  <Alert
                    title={t('expected_firmware_mismatch')}
                    status="warning"
                    my={2}
                    icon={<ErrorAlertIcon fill="warning" w={6} h={6} />}
                  />
                )}
                <Flex gap={8} direction="row">
                  <Flex py={4} px={2} minW="170px">
                    <KeyIcon iconKey={iconKey2} isPending={isPending} keyType={data?.key2?.type} />
                    <Flex direction="column" ml={3}>
                      <Text fontSize="sm" fontWeight="bold">
                        {t('marking')}
                      </Text>
                      <Text fontSize="sm" truncate lineClamp={1} maxW="140px">
                        {isSuccessKey(data?.key2) ? data?.key2?.marking : t('unknown_key')}
                      </Text>
                    </Flex>
                  </Flex>
                  {data?.key2?.name && (
                    <Flex direction="column" py={4} px={2}>
                      <Text fontSize="sm" fontWeight="bold">
                        {t('name')}
                      </Text>
                      <Text fontSize="sm" truncate lineClamp={1} maxW="140px">
                        {isSuccessKey(data?.key2) ? data?.key2?.name : t('unknown_key')}
                      </Text>
                    </Flex>
                  )}
                </Flex>
                <>{extendedInfo?.status === 'SUCCESS' && <ExtendedKeyInfo extendedInfo={extendedInfo} />}</>
                <Box>
                  <RefreshButton
                    canGetExtendedInfo={canGetExtendedInfo}
                    onRefresh={handleRefresh}
                    isInitiating={isInitiating}
                    isPendingExtended={isPendingExtended}
                  />
                </Box>
              </>
            ) : (
              <EmptySlotLocalPD isPending={isPending} variant="extended" />
            )}
          </Box>
        </Stack>
      </Popover>

      <IconButton
        variant="outline"
        size="sm"
        aria-label={t('get_key_status')}
        icon={<RefreshIcon fill="primary.light" color="transparent" />}
        onClick={handleQuickRefresh}
        loading={isPending}
      />
    </Flex>
  )
}
