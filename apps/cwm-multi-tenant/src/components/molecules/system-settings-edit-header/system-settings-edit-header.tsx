import { useTranslation } from '@roar/locales'
import { Button, Flex, Heading, Text } from '@roar/ui'
import { useResetRecoilState } from 'recoil'

import { systemSettingsStore } from '@/store'

export const SystemSettingsEditHeader = ({ onCancel }: { onCancel: () => void }): JSX.Element => {
  const { t } = useTranslation('settings')
  const resetSystemSettings = useResetRecoilState(systemSettingsStore)

  const handleCancel = () => {
    resetSystemSettings()
    onCancel()
  }
  return (
    <Flex justify="space-between" mt={4}>
      <Flex direction="column" gap={3}>
        <Heading as="h1" fontSize="xl">
          {t('system_settings.title')}
        </Heading>
        <Text fontSize="sm" fontWeight="bold" display="inline-flex">
          <Text color="error" mr={1} fontWeight="bold" as="code">
            *
          </Text>
          {t('required_fields')}
        </Text>
      </Flex>
      <Flex gap={3}>
        <Button size="md" variant="outline" onClick={handleCancel}>
          {t('cancel')}
        </Button>
        <Button size="md">{t('save_changes')}</Button>
      </Flex>
    </Flex>
  )
}
