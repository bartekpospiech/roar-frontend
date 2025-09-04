import {
  BatteryStatus0Icon,
  BatteryStatus2Icon,
  BatteryStatus3Icon,
  BatteryStatus4Icon,
  ChevronDownIcon,
  CKeyBlIcon,
  CKeyIcon,
  CKeyMasterBlIcon,
  CKeyMasterIcon,
  ErrorAlertIcon,
  KeyDynamicBlIcon,
  KeyDynamicIcon,
  KeyEmptyIcon,
  KeyNormalBlIcon,
  KeyNormalIcon,
  KeyQuartzBlIcon,
  KeyQuartzIcon,
  KeyUnknownIcon,
  RefreshIcon,
} from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Alert, Box, Button, Flex, IconButton, Link, Popover, Separator, Spinner, Stack, Text, Tooltip } from '@roar/ui'
import { formatDate, getIconKey } from '@roar/utils'
import { useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'

import { useGetLocalPDExtendedInfo, useInitiateLocalPDExtendedInfo, useLocalPD } from '@/hooks'
import { queryKeys } from '@/hooks/keys'

import { Views } from './key-box.schema'

export const KeyBox = (): JSX.Element => {
  const { t } = useTranslation('keys')
  const { data, isPending, refetch: refetchBasicInfo } = useLocalPD()
  const { mutate: initiateExtendedInfo, isPending: isInitiating } = useInitiateLocalPDExtendedInfo()
  const { data: extendedInfo, refetch: refetchExtendedInfo, isPending: isPendingExtended } = useGetLocalPDExtendedInfo()
  const [shouldFetchExtended, setShouldFetchExtended] = useState(false)
  const queryClient = useQueryClient()

  useEffect(() => {
    if (!shouldFetchExtended) {
      return
    }

    const fetchExtended = async () => {
      const { data } = await refetchExtendedInfo()
      if (data?.status === 'WAITING') {
        setTimeout(fetchExtended, 1000)
      } else {
        setShouldFetchExtended(false)
        refetchBasicInfo()
      }
    }

    fetchExtended()
  }, [shouldFetchExtended, refetchExtendedInfo, refetchBasicInfo])

  const keyIconMap = {
    CKey: <CKeyIcon color="transparent" />,
    CKeyBl: <CKeyBlIcon color="transparent" mt={2} w={10} h={10} />,
    CKeyMaster: <CKeyMasterIcon color="transparent" />,
    CKeyMasterBl: <CKeyMasterBlIcon color="transparent" mt={2} w={10} h={10} />,
    KeyDynamicBl: <KeyDynamicBlIcon color="transparent" mt={2} w={10} h={10} />,
    KeyDynamic: <KeyDynamicIcon color="transparent" />,
    KeyQuartzBl: <KeyQuartzBlIcon color="transparent" mt={2} w={10} h={10} />,
    KeyQuartz: <KeyQuartzIcon color="transparent" />,
    KeyNormalBl: <KeyNormalBlIcon color="transparent" mt={2} w={10} h={10} />,
    KeyNormal: <KeyNormalIcon color="transparent" />,
  }

  const batteryIconMap = {
    CRITICAL: <BatteryStatus0Icon mr={4} w="6" h="6" />,
    LOW: <BatteryStatus2Icon mr={4} w="6" h="6" />,
    NORMAL: <BatteryStatus3Icon mr={4} w="6" h="6" />,
    EXCELLENT: <BatteryStatus4Icon mr={4} w="6" h="6" />,
  }

  const iconKey1 = getIconKey(data?.key1?.type, data?.key1?.bluetoothSupported)
  const iconKey2 = getIconKey(data?.key2?.type, data?.key2?.bluetoothSupported)

  const canGetExtendedInfo =
    data?.key2?.status !== 'UNKNOWN_KEY' &&
    (data?.key1?.type === 'CKEY' || data?.key1?.type === 'MASTER_CKEY' || data?.key1?.type === 'SUBMASTER_CKEY')
  const isCkeyRightSlot =
    data?.key2?.type === 'CKEY' || data?.key2?.type === 'MASTER_CKEY' || data?.key2?.type === 'SUBMASTER_CKEY'

  return (
    <Flex px={8} gap={6} data-testid={Views.KEY_BOX} alignItems="center">
      {Object.keys(data?.key1 || {}).length !== 0 ? (
        <Flex alignItems="center" id={data?.key1?.uuid} pr={3}>
          <IconButton
            variant="plain"
            size="md"
            rounded="full"
            loading={isPending}
            icon={iconKey1 ? keyIconMap[iconKey1] : <KeyUnknownIcon w={10} h={10} mt={2} />}
            aria-label={t(data?.key1?.type?.toLowerCase() || t('unknown_key'))}
          />
          <Text fontSize="sm" fontWeight="semibold" ml={3}>
            {data?.key1?.status !== 'UNKNOWN_KEY' ? data?.key1?.marking : t('unknown')}
          </Text>
        </Flex>
      ) : (
        <EmptySlot isPending={isPending} label={t('no_key')} />
      )}
      {Object.keys(data?.key2 || {}).length !== 0 ? (
        <Flex alignItems="center" id={data?.key2?.uuid} pr={3}>
          <IconButton
            variant="plain"
            size="md"
            rounded="full"
            loading={isPending}
            icon={iconKey2 ? keyIconMap[iconKey2] : <KeyUnknownIcon w={10} h={10} mt={2} />}
            aria-label={t(data?.key2?.type?.toLowerCase() || t('unknown_key'))}
          />
          {data?.key2?.uuid && !isCkeyRightSlot ? (
            <Link focusRing="none" href={`/keys/${data?.key2?.uuid}`}>
              <Text fontSize="sm" fontWeight="semibold" ml={3}>
                {data?.key2?.status === 'SUCCESS' ? data?.key2?.marking : t('unknown')}
              </Text>
            </Link>
          ) : (
            <Text fontSize="sm" fontWeight="semibold" ml={3}>
              {data?.key2?.status === 'SUCCESS' ? data?.key2?.marking : t('unknown')}
            </Text>
          )}
        </Flex>
      ) : (
        <EmptySlot isPending={isPending} label={t('no_key')} />
      )}
      <Popover
        buttonTrigger={
          <Box>
            <Button variant="ghost">
              <ChevronDownIcon fill="primary.light" mt={2} />
            </Button>
          </Box>
        }
        positioning={{ placement: 'bottom-end' }}
      >
        <Stack>
          <Box key={data?.key1?.uuid}>
            <Text fontSize="xs" color="blackAlpha.700">
              {t('c_key_slot')}
            </Text>
            {Object.keys(data?.key1 || {}).length !== 0 ? (
              <Flex gap={8} direction="row">
                <Flex py={4} px={2} minW="170px">
                  <IconButton
                    variant="plain"
                    size="md"
                    rounded="full"
                    loading={isPending}
                    mr={3}
                    icon={iconKey1 ? keyIconMap[iconKey1] : <KeyUnknownIcon w={10} h={10} mt={1} />}
                    aria-label={t(data?.key1?.type?.toLowerCase() || '')}
                  />
                  <Flex direction="column">
                    <Text fontSize="sm" fontWeight="bold">
                      {t('marking')}
                    </Text>
                    <Text fontSize="sm">
                      {data?.key1?.status !== 'UNKNOWN_KEY' ? data?.key1?.marking : t('unknown_key')}
                    </Text>
                  </Flex>
                </Flex>
                <Flex direction="column" py={4} px={2}>
                  <Text fontSize="sm" fontWeight="bold">
                    {t('name')}
                  </Text>
                  <Text fontSize="sm" lineClamp={1}>
                    {data?.key1?.status !== 'UNKNOWN_KEY' ? data?.key1?.name : t('unknown_key')}
                  </Text>
                </Flex>
              </Flex>
            ) : (
              <Flex gap={8} direction="row">
                <Flex py={4} px={2} minW="170px">
                  <IconButton
                    variant="plain"
                    size="md"
                    rounded="full"
                    loading={isPending}
                    mr={3}
                    icon={<KeyEmptyIcon w={10} h={10} mt={1} />}
                    aria-label={t('no_key')}
                  />
                  <Flex direction="column">
                    <Text fontSize="sm" fontWeight="bold">
                      {t('marking')}
                    </Text>
                    <Text fontSize="sm">{t('no_key')}</Text>
                  </Flex>
                </Flex>
                <Flex direction="column" py={4} px={2}>
                  <Text fontSize="sm" fontWeight="bold">
                    {t('name')}
                  </Text>
                  <Text fontSize="sm" lineClamp={1}>
                    {t('no_key')}
                  </Text>
                </Flex>
              </Flex>
            )}
          </Box>
          {Object.keys(data?.key2 || {}).length !== 0 && <Separator />}
          {Object.keys(data?.key2 || {}).length !== 0 ? (
            <Box key={data?.key2?.uuid}>
              <Text fontSize="xs" color="blackAlpha.700">
                {t('key_slot')}
              </Text>
              {extendedInfo?.firmwareVersion !== extendedInfo?.expectedFirmwareVersion && (
                <Alert
                  title={t('expected_firmware_mismatch')}
                  status="warning"
                  my={2}
                  icon={<ErrorAlertIcon fill="warning" w={6} h={6} />}
                />
              )}
              <Flex gap={8} direction="row">
                <Flex py={4} px={2} minW="170px">
                  <IconButton
                    variant="plain"
                    size="md"
                    rounded="full"
                    loading={isPending}
                    mr={3}
                    icon={iconKey2 ? keyIconMap[iconKey2] : <KeyUnknownIcon w={10} h={10} />}
                    aria-label={t(data?.key2?.type?.toLowerCase() || t('unknown_key'))}
                  />
                  <Flex direction="column">
                    <Text fontSize="sm" fontWeight="bold">
                      {t('marking')}
                    </Text>
                    <Text fontSize="sm">
                      {data?.key2?.status === 'SUCCESS' ? data?.key2?.marking : t('unknown_key')}
                    </Text>
                  </Flex>
                </Flex>
                {data?.key2?.name && (
                  <Flex direction="column" py={4} px={2}>
                    <Text fontSize="sm" fontWeight="bold">
                      {t('name')}
                    </Text>
                    <Text fontSize="sm" lineClamp={1}>
                      {data?.key2?.status === 'SUCCESS' ? data?.key2?.name : t('unknown_key')}
                    </Text>
                  </Flex>
                )}
              </Flex>
              {(isInitiating || isPendingExtended) && (
                <Flex py={2} justify="center">
                  <Spinner size="xs" />
                </Flex>
              )}
              {extendedInfo?.status === 'SUCCESS' && (
                <Flex direction="column" mb={4}>
                  <Flex gap={8} direction="row">
                    {extendedInfo.batteryLevel && (
                      <Flex py={4} px={2} minW="170px" alignItems="center" pl={4}>
                        {batteryIconMap[extendedInfo?.batteryLevel]}
                        <Flex direction="column" pl={1}>
                          <Text fontSize="sm" fontWeight="bold">
                            {t('battery_status')}
                          </Text>
                          <Text fontSize="sm">{t(`battery_level.${extendedInfo.batteryLevel?.toLowerCase()}`)}</Text>
                        </Flex>
                      </Flex>
                    )}

                    {extendedInfo.timeInKey && (
                      <Flex py={4} px={2} direction="column">
                        <Text fontSize="sm" fontWeight="bold">
                          {t('time_in_key')}
                        </Text>
                        <Text fontSize="sm">{formatDate(extendedInfo.timeInKey)}</Text>
                      </Flex>
                    )}
                  </Flex>
                  <Flex gap={8} direction="row">
                    {extendedInfo.firmwareVersion && (
                      <Flex py={4} pl={12} direction="column" minW="170px">
                        <Text fontSize="sm" fontWeight="bold" pl={3}>
                          {t('firmware')}
                        </Text>
                        <Text fontSize="sm" pl={3}>
                          {extendedInfo.firmwareVersion}
                        </Text>
                      </Flex>
                    )}
                    {extendedInfo.expectedFirmwareVersion && (
                      <Flex py={4} px={2} direction="column">
                        <Text fontSize="sm" fontWeight="bold">
                          {t('expected_firmware')}
                        </Text>
                        <Text fontSize="sm">{extendedInfo.expectedFirmwareVersion}</Text>
                      </Flex>
                    )}
                  </Flex>
                </Flex>
              )}
              {canGetExtendedInfo ? (
                <Box>
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => {
                      refetchBasicInfo()
                      initiateExtendedInfo(undefined, {
                        onSuccess: () => setShouldFetchExtended(true),
                      })
                    }}
                    loading={isInitiating || isPendingExtended}
                  >
                    <RefreshIcon fill="primary.light" color="transparent" /> {t('get_key_status')}
                  </Button>
                </Box>
              ) : (
                <Box>
                  <Tooltip content={t('insert_c-key')} placement="bottom-start" showArrow>
                    <Button variant="outline" size="md" disabled>
                      <RefreshIcon fill="gray" color="transparent" /> {t('get_key_status')}
                    </Button>
                  </Tooltip>
                </Box>
              )}
            </Box>
          ) : (
            <>
              <Text fontSize="xs" color="blackAlpha.700">
                {t('key_slot')}
              </Text>
              <Flex gap={8} direction="row">
                <Flex py={4} px={2} minW="170px">
                  <IconButton
                    variant="plain"
                    size="md"
                    rounded="full"
                    loading={isPending}
                    mr={3}
                    icon={<KeyEmptyIcon w={10} h={10} />}
                    aria-label={t('no_key')}
                  />
                  <Flex direction="column">
                    <Text fontSize="sm" fontWeight="bold">
                      {t('marking')}
                    </Text>
                    <Text fontSize="sm">{t('no_key')}</Text>
                  </Flex>
                </Flex>

                <Flex direction="column" py={4} px={2}>
                  <Text fontSize="sm" fontWeight="bold">
                    {t('name')}
                  </Text>
                  <Text fontSize="sm" lineClamp={1}>
                    {t('no_key')}
                  </Text>
                </Flex>
              </Flex>
            </>
          )}
        </Stack>
      </Popover>
      <IconButton
        variant="outline"
        size="sm"
        aria-label={t('get_key_status')}
        icon={<RefreshIcon fill="primary.light" color="transparent" />}
        onClick={() => {
          queryClient.removeQueries({ queryKey: [queryKeys.LOCALPD_EXTENDED] })
          refetchBasicInfo()
        }}
        loading={isPending}
      />
    </Flex>
  )
}

const EmptySlot = ({ isPending, label }: { isPending: boolean; label: string }): JSX.Element => (
  <Flex alignItems="center">
    <IconButton
      variant="plain"
      size="md"
      rounded="full"
      loading={isPending}
      icon={<KeyEmptyIcon w={10} h={10} mt={2} />}
      aria-label={label}
    />
    <Text fontSize="sm" fontWeight="semibold" ml={3}>
      {!isPending && label}
    </Text>
  </Flex>
)
