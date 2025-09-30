import { ErrorAlertIcon, InfoAlertIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Alert, Card, Flex, Stack, Text } from '@roar/ui'

import type { SystemSettings } from '@roar/api'

type CLIQRemoteTabProps = {
  data: SystemSettings['remoteSettings']
}

export const CLIQRemoteTab = ({ data }: CLIQRemoteTabProps): React.JSX.Element => {
  const { t } = useTranslation('settings')

  const certStatusMap: Record<
    NonNullable<SystemSettings['remoteSettings']>['serverCaCertificate']['status'],
    { variant: 'error' | 'warning' | 'info' | 'success'; message: string }
  > = {
    EXPIRED: {
      variant: 'error',
      message: t('system_settings.expired_certificate'),
    },
    MISSING: {
      variant: 'warning',
      message: t('system_settings.missing_certificate'),
    },
    NOT_VALID_YET: {
      variant: 'info',
      message: t('system_settings.not_valid_yet_certificate'),
    },
    PARSE_ERROR: {
      variant: 'error',
      message: t('system_settings.parse_error'),
    },
    VALID: {
      variant: 'success',
      message: '',
    },
  }

  const certStatus = data?.serverCaCertificate?.status
  const certAlert = certStatus && certStatus !== 'VALID' ? certStatusMap[certStatus] : null
  return (
    <Card height="auto">
      <Stack gap={6} w="full">
        <Flex align="top">
          <Flex flex="1">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.service_url')}
            </Text>
          </Flex>
          <Flex flex="3">
            <Stack>
              <Text fontSize="sm">{data?.url}</Text>
              {data?.url !== data?.generalUrl && (
                <Alert
                  status="info"
                  title={t('system_settings.remote_url_mismatch', {
                    generalUrl: data?.generalUrl ?? '—',
                    interpolation: { escapeValue: false },
                  })}
                  icon={<InfoAlertIcon color="white" fill="primary.light" />}
                />
              )}
            </Stack>
          </Flex>
        </Flex>
        <Flex align="center">
          <Flex flex="1">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.alternative_service_url')}
            </Text>
          </Flex>
          <Flex flex="3">
            <Text fontSize="sm">{data?.alternativeUrl}</Text>
          </Flex>
        </Flex>
        <Flex align="start">
          <Flex flex="1">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.server_ca_certificate')}
            </Text>
          </Flex>
          <Flex flex="3">
            <Stack gap={3}>
              <Text fontSize="sm">{data?.serverCaCertificate.subject}</Text>
              {certAlert && (
                <Alert
                  status={certAlert.variant}
                  title={certAlert.message}
                  icon={<ErrorAlertIcon fill="error" w={6} h={6} />}
                />
              )}
            </Stack>
          </Flex>
        </Flex>
      </Stack>
    </Card>
  )
}
