import { BatteryStatus1Icon, BatteryStatus3Icon, ChevronDownIcon, CKeyIcon, KeyNormal, RefreshIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Divider, Flex, Popover, Stack, Text } from '@roar/ui'
import { Button, IconButton } from '@roar/ui-v2'

import { keys, Views } from './key-box.schema'

export const KeyBox = (): JSX.Element => {
  const { t } = useTranslation('keys')
  return (
    <Flex px={8} gap={6} data-testid={Views.KEY_BOX} alignItems="center">
      {keys.map(key => (
        <Flex alignItems="center" key={key.id} pr={3}>
          <IconButton
            variant="plain"
            bg="{colors.brand.100}"
            size="md"
            rounded="full"
            icon={key.type === 'c_key' ? <CKeyIcon /> : <KeyNormal />}
            aria-label={t(key.type)}
          />
          <Text fontSize="sm" fontWeight="semibold" align="end" ml={3}>
            {key.marking}
          </Text>
        </Flex>
      ))}
      <Popover
        buttonTrigger={
          <Box>
            <Button variant="ghost">
              <ChevronDownIcon fill="primary.light" mt={2} />
            </Button>
          </Box>
        }
        placement="bottom-end"
      >
        <Stack>
          {keys.map((key, index) => (
            <Box key={key.id}>
              <Text fontSize="xs" color="blackAlpha.700">
                {t(key.type)}
              </Text>
              <Flex gap={12} direction="row">
                <Flex p={4}>
                  <IconButton
                    variant="plain"
                    bg="{colors.brand.100}"
                    size="md"
                    rounded="full"
                    mr={3}
                    icon={key.type === 'c_key' ? <CKeyIcon /> : <KeyNormal />}
                    aria-label="Marking"
                  />
                  <Flex direction="column">
                    <Text fontSize="sm" fontWeight="bold">
                      {t('marking')}
                    </Text>
                    <Text fontSize="sm">{key.marking}</Text>
                  </Flex>
                </Flex>
                <Flex direction="column" p={4}>
                  <Text fontSize="sm" fontWeight="bold">
                    {t('name')}
                  </Text>
                  <Text fontSize="sm" noOfLines={1}>
                    {key.name}
                  </Text>
                </Flex>
              </Flex>
              {(key.batteryStatus || key.firmwareVersion || key.timeInKey) && (
                <Flex direction="column" mb={4}>
                  <Flex wrap="wrap" justifyContent="space-between">
                    {key.batteryStatus && (
                      <Flex p={4} alignItems="center" flex="1 1 50%">
                        {key.batteryStatus >= 80 ? (
                          <BatteryStatus3Icon color="success" mr={4} />
                        ) : (
                          <BatteryStatus1Icon color="warning" mr={4} />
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
              )}
              {key.type === 'key' && (
                <Button variant="outline" size="md">
                  <RefreshIcon fill="primary.light" color="transparent" /> {t('get_key_status')}
                </Button>
              )}
              {index < keys.length - 1 && <Divider borderBottom="1px solid" borderColor="blackAlpha.300" />}
            </Box>
          ))}
        </Stack>
      </Popover>
      <IconButton
        variant="outline"
        size="sm"
        aria-label={t('get_key_status')}
        icon={<RefreshIcon fill="primary.light" color="transparent" />}
      />
    </Flex>
  )
}
