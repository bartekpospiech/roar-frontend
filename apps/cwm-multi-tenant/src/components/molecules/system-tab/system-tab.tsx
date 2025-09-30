import { CheckCircleIcon, XCircleIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Card, Flex, Stack, Text } from '@roar/ui'

import type { SystemSettings } from '@roar/api'

import { userMessagingLanguage } from '../administration-edit-tab/administration-edit-tab.schema'

type SystemTabProps = {
  general: SystemSettings['generalSettings']
  notification: SystemSettings['notificationSettings']
  remote: SystemSettings['remoteSettings']
  wallPDGeneration2Settings: SystemSettings['wallPDGeneration2_802_1x_authenticationSettings']
  administration: SystemSettings['administrationSettings']
}

export const SystemTab = ({
  general,
  notification,
  remote,
  wallPDGeneration2Settings,
  administration,
}: SystemTabProps): React.JSX.Element => {
  const { t } = useTranslation('settings')

  const languageLabel = userMessagingLanguage.find(lang => lang.value === administration?.defaultLanguage)?.label
  return (
    <Card height="auto">
      <Stack gap={6} w={['100%', '100%', '80%', '60%', '60%']}>
        <Flex align="center">
          <Flex flex="3">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.base_time_zone')}
            </Text>
          </Flex>
          <Flex flex="1">
            <Text fontSize="sm">{general?.systemBaseTimeZone}</Text>
          </Flex>
        </Flex>
        <Flex align="center">
          <Flex flex="3">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.approvals')}
            </Text>
          </Flex>
          <Flex flex="1">
            {general?.approvalsEnabled === true ? (
              <CheckCircleIcon color="transparent" />
            ) : (
              <XCircleIcon color="transparent" />
            )}
          </Flex>
        </Flex>
        <Flex align="center">
          <Flex flex="3">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.cliq_remote_system')}
            </Text>
          </Flex>
          <Flex flex="1">
            {remote?.globalUrl !== null || undefined ? (
              <CheckCircleIcon color="transparent" />
            ) : (
              <XCircleIcon color="transparent" />
            )}
          </Flex>
        </Flex>
        <Flex align="center">
          <Flex flex="3">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.support_cylinder_groups')}
            </Text>
          </Flex>
          <Flex flex="1">
            {general?.supportsCylinderGroups === true ? (
              <CheckCircleIcon color="transparent" />
            ) : (
              <XCircleIcon color="transparent" />
            )}
          </Flex>
        </Flex>
        <Flex align="center">
          <Flex flex="3">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.silently_block_keys')}
            </Text>
          </Flex>
          <Flex flex="1">
            {general?.silentlyBlockLostKeysEnabled === true ? (
              <CheckCircleIcon color="transparent" />
            ) : (
              <XCircleIcon color="transparent" />
            )}
          </Flex>
        </Flex>
        <Flex align="center">
          <Flex flex="3">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.block_lost_keys_extention_import')}
            </Text>
          </Flex>
          <Flex flex="1">
            {general?.silentlyBlockLostKeysEnabled === true ? (
              <CheckCircleIcon color="transparent" />
            ) : (
              <XCircleIcon color="transparent" />
            )}
          </Flex>
        </Flex>
        <Flex align="center">
          <Flex flex="3">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.hierarchical_administartors')}
            </Text>
          </Flex>
          <Flex flex="1">
            {general?.hierarchicalAdministratorsEnabled === true ? (
              <CheckCircleIcon color="transparent" />
            ) : (
              <XCircleIcon color="transparent" />
            )}
          </Flex>
        </Flex>
        <Flex align="center">
          <Flex flex="3">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.wall_pd_generation_2')}
            </Text>
          </Flex>
          <Flex flex="1">
            {wallPDGeneration2Settings?.enabled === true ? (
              <CheckCircleIcon color="transparent" />
            ) : (
              <XCircleIcon color="transparent" />
            )}
          </Flex>
        </Flex>
        <Flex align="center">
          <Flex flex="3">
            <Text fontWeight="semibold" fontSize="sm">
              {t('system_settings.user_messaging')}
            </Text>
          </Flex>
          <Flex flex="1">
            {notification?.enabled === true ? (
              <CheckCircleIcon color="transparent" />
            ) : (
              <XCircleIcon color="transparent" />
            )}
          </Flex>
        </Flex>
        <Flex align="center">
          <Flex flex="3">
            <Text fontSize="sm">{t('system_settings.user_messaging_language')}</Text>
          </Flex>
          <Flex flex="1">
            <Text fontSize="sm">{languageLabel}</Text>
          </Flex>
        </Flex>
        <Flex align="center">
          <Flex flex="3">
            <Text fontSize="sm">{t('system_settings.emails_after_remote_update')}</Text>
          </Flex>
          <Flex flex="1">
            {notification?.afterRemoteUpdate?.enabled === true ? (
              <CheckCircleIcon color="transparent" />
            ) : (
              <XCircleIcon color="transparent" />
            )}
          </Flex>
        </Flex>
        <Flex align="center">
          <Flex flex="3">
            <Text fontSize="sm">{t('system_settings.email_after_data_change')}</Text>
          </Flex>
          <Flex flex="1">
            {notification?.afterEmployeeDataUpdate?.enabled === true ? (
              <CheckCircleIcon color="transparent" />
            ) : (
              <XCircleIcon color="transparent" />
            )}
          </Flex>
        </Flex>
        <Flex align="center">
          <Flex flex="3">
            <Text fontSize="sm">{t('system_settings.email_after_wall_pd_ofline')}</Text>
          </Flex>
          <Flex flex="1">
            {notification?.afterWallPdGoOffline?.enabled === true ? (
              <CheckCircleIcon color="transparent" />
            ) : (
              <XCircleIcon color="transparent" />
            )}
          </Flex>
        </Flex>
      </Stack>
    </Card>
  )
}
