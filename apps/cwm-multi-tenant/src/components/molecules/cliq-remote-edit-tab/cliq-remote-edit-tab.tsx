import { ErrorAlertIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Alert, Card, Flex, Stack, Text } from '@roar/ui'

export const CLIQRemoteEditTab = (): React.JSX.Element => {
  const { t } = useTranslation('settings')
  return (
    <Card height="auto">
      <Stack gap={6} w="full">
        <Flex align="center">
          <Flex flex="1">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.service_url')}
            </Text>
          </Flex>
          <Flex flex="3">www.serviceurl.com</Flex>
        </Flex>
        <Flex align="center">
          <Flex flex="1">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.alternative_service_url')}
            </Text>
          </Flex>
          <Flex flex="3">www.serviceurl.com</Flex>
        </Flex>
        <Flex align="start">
          <Flex flex="1">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.server_ca_certificate')}
            </Text>
          </Flex>
          <Flex flex="3">
            <Stack gap={3}>
              <Text>O=ASSA ABLOY AB</Text>
              <Text>O=ASSA ABLOY AB</Text>
              <Text>O=ASSA ABLOY AB</Text>
              <Alert status="error" title="The certificate has expired" icon={<ErrorAlertIcon fill="error" />} />
            </Stack>
          </Flex>
        </Flex>
      </Stack>
    </Card>
  )
}
