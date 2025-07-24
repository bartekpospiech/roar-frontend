import {
  ChevronDownIcon,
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
  RefreshIcon,
} from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, Flex, IconButton, Popover, Separator, Stack, Text } from '@roar/ui'
import { getIconKey } from '@roar/utils'

import { useLocalPD } from '@/hooks'

import { Views } from './key-box.schema'

export const KeyBox = (): JSX.Element => {
  const { t } = useTranslation('keys')
  const { data, isPending, refetch } = useLocalPD()

  const iconMap = {
    CKey: <CKeyIcon color="transparent" />,
    CKeyBl: <CKeyBlIcon color="transparent" />,
    CKeyMaster: <CKeyMasterIcon color="transparent" />,
    CKeyMasterBl: <CKeyMasterBlIcon color="transparent" />,
    KeyDynamicBl: <KeyDynamicBlIcon color="transparent" />,
    KeyDynamic: <KeyDynamicIcon color="transparent" />,
    KeyQuartzBl: <KeyQuartzBlIcon color="transparent" />,
    KeyQuartz: <KeyQuartzIcon color="transparent" />,
    KeyNormalBl: <KeyNormalBlIcon color="transparent" />,
    KeyNormal: <KeyNormalIcon color="transparent" />,
  } as const

  const iconKey1 = getIconKey(data?.key1?.type, data?.key1?.bluetoothSupported)
  const iconKey2 = getIconKey(data?.key2?.type, data?.key2?.bluetoothSupported)

  return (
    <Flex px={8} gap={6} data-testid={Views.KEY_BOX} alignItems="center">
      <Flex alignItems="center" id={data?.key1?.uuid} pr={3}>
        <IconButton
          variant="plain"
          size="md"
          rounded="full"
          loading={isPending}
          icon={iconKey1 ? iconMap[iconKey1] : <CKeyIcon />}
          aria-label={t(data?.key1?.type || '')}
        />
        <Text fontSize="sm" fontWeight="semibold" ml={3}>
          {data?.key1?.marking}
        </Text>
      </Flex>
      {Object.keys(data?.key2 || {}).length !== 0 && (
        <Flex alignItems="center" id={data?.key2?.uuid} pr={3}>
          <IconButton
            variant="plain"
            size="md"
            rounded="full"
            loading={isPending}
            icon={iconKey2 ? iconMap[iconKey2] : <KeyNormalIcon />}
            aria-label={t(data?.key2?.type || '')}
          />
          <Text fontSize="sm" fontWeight="semibold" ml={3}>
            {data?.key2?.marking}
          </Text>
        </Flex>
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
              {t('c_key')}
            </Text>
            <Flex gap={12} direction="row">
              <Flex p={4} minW="170px">
                <IconButton
                  variant="plain"
                  size="md"
                  rounded="full"
                  loading={isPending}
                  mr={3}
                  icon={iconKey1 ? iconMap[iconKey1] : <CKeyIcon />}
                  aria-label="Marking"
                />
                <Flex direction="column">
                  <Text fontSize="sm" fontWeight="bold">
                    {t('marking')}
                  </Text>
                  <Text fontSize="sm">{data?.key1?.marking}</Text>
                </Flex>
              </Flex>
              <Flex direction="column" p={4}>
                <Text fontSize="sm" fontWeight="bold">
                  {t('name')}
                </Text>
                <Text fontSize="sm" lineClamp={1}>
                  {data?.key1?.name}
                </Text>
              </Flex>
            </Flex>
          </Box>
          {Object.keys(data?.key2 || {}).length !== 0 && <Separator />}
          {Object.keys(data?.key2 || {}).length !== 0 && (
            <Box key={data?.key2?.uuid}>
              <Text fontSize="xs" color="blackAlpha.700">
                {t('key')}
              </Text>
              <Flex gap={12} direction="row">
                <Flex p={4} minW="170px">
                  <IconButton
                    variant="plain"
                    size="md"
                    rounded="full"
                    loading={isPending}
                    mr={3}
                    icon={iconKey2 ? iconMap[iconKey2] : <KeyNormalIcon />}
                    aria-label="Marking"
                  />
                  <Flex direction="column">
                    <Text fontSize="sm" fontWeight="bold">
                      {t('marking')}
                    </Text>
                    <Text fontSize="sm">{data?.key2?.marking}</Text>
                  </Flex>
                </Flex>
                <Flex direction="column" p={4}>
                  <Text fontSize="sm" fontWeight="bold">
                    {t('name')}
                  </Text>
                  <Text fontSize="sm" lineClamp={1}>
                    {data?.key2?.name}
                  </Text>
                </Flex>
              </Flex>
              {/* {(key.batteryStatus || key.firmwareVersion || key.timeInKey) && (
                <Flex direction="column" mb={4}>
                  <Flex wrap="wrap" justifyContent="space-between">
                    {key.batteryStatus && (
                      <Flex p={4} alignItems="center" flex="1 1 50%">
                        {key.batteryStatus >= 80 ? (
                          <BatteryStatus3Icon color="success" mr={4} w="6" h="6" />
                        ) : (
                          <BatteryStatus1Icon color="warning" mr={4} w="6" h="6" />
                        )}
                        <Text fontSize="sm" fontWeight="bold">
                          {t('battery_status')}
                        </Text>
                      </Flex>
                    )}
                    {key.firmwareVersion && (
                      <Flex p={4} direction="column" align="center" flex="1 1 50%">
                        <Text fontSize="sm" fontWeight="bold">
                          {t('firmware')}
                        </Text>
                        <Text fontSize="sm">{key.firmwareVersion}</Text>
                      </Flex>
                    )}
                    {key.timeInKey && (
                      <Flex
                        p={4}
                        direction="column"
                        align="baseline"
                        flex="1 1 50%"
                        ml={key.batteryStatus && key.firmwareVersion ? 12 : 0}
                      >
                        <Text fontSize="sm" fontWeight="bold">
                          {t('time_in_key')}
                        </Text>
                        <Text fontSize="sm">{key.timeInKey}</Text>
                      </Flex>
                    )}
                  </Flex>
                </Flex>
              )} */}
            </Box>
          )}
          <Box>
            <Button variant="outline" size="md">
              <RefreshIcon fill="primary.light" color="transparent" /> {t('get_key_status')}
            </Button>
          </Box>
        </Stack>
      </Popover>
      <IconButton
        variant="outline"
        size="sm"
        aria-label={t('get_key_status')}
        icon={<RefreshIcon fill="primary.light" color="transparent" />}
        onClick={() => refetch()}
        loading={isPending}
      />
    </Flex>
  )
}
