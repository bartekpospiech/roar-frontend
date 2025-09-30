import { CheckIcon, XMarkIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Card, Checkbox, Flex, Stack, Text } from '@roar/ui'

import { NotificationsEdit } from '../notifications-edit/notifications-edit'

export const SystemEditTab = (): React.JSX.Element => {
  const { t } = useTranslation('settings')
  return (
    <Card height="auto">
      <Stack gap={6} w={['100%', '100%', '80%', '60%', '60%']}>
        <Flex align="center" justify="space-between">
          <Text fontWeight="semibold" fontSize="sm">
            {t('system_settings.approvals')}
          </Text>
          <Checkbox size="lg" defaultChecked />
        </Flex>
        <Flex align="center" justify="space-between">
          <Text fontWeight="semibold" fontSize="sm">
            {t('system_settings.cliq_remote_system')}
          </Text>
          <CheckIcon color="green.600" />
        </Flex>
        <Flex align="center" justify="space-between">
          <Text fontWeight="semibold" fontSize="sm">
            {t('system_settings.support_cylinder_groups')}
          </Text>
          <CheckIcon color="green.600" />
        </Flex>
        <Flex align="center" justify="space-between">
          <Text fontWeight="semibold" fontSize="sm">
            {t('system_settings.base_time_zone')}
          </Text>
          <Text fontSize="sm" color="text.muted">
            Europe/Belgrad
          </Text>
        </Flex>
        <Flex align="center" justify="space-between">
          <Text fontWeight="semibold" fontSize="sm">
            {t('system_settings.flexible_revalidation')}
          </Text>
          <CheckIcon color="green.600" />
        </Flex>
        <Flex align="center" justify="space-between">
          <Text fontWeight="semibold" fontSize="sm">
            {t('system_settings.web_services_integration')}
          </Text>
          <Checkbox size="lg" defaultChecked />
        </Flex>
        <Flex align="center" justify="space-between">
          <Text fontWeight="semibold" fontSize="sm">
            {t('system_settings.silently_block_keys')}
          </Text>
          <CheckIcon color="green.600" />
        </Flex>
        <Flex align="center" justify="space-between">
          <Text fontWeight="semibold" fontSize="sm">
            {t('system_settings.hierarchical_administartors')}
          </Text>
          <XMarkIcon color="error" />
        </Flex>
      </Stack>
      <Stack gap={6} w={['100%', '100%', '80%', '60%', '60%']}>
        <NotificationsEdit />
      </Stack>
    </Card>
  )
}
