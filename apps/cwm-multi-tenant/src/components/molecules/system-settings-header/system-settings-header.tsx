import { useTranslation } from '@roar/locales'
import { Flex, Heading, Text } from '@roar/ui'
import { Button } from '@roar/ui-v2'
import { useResetRecoilState } from 'recoil'

import { systemSettingsStore } from '@/store'

export const SystemSettingsHeader = (): JSX.Element => {
  const { t } = useTranslation('settings')
  const resetSystemSettings = useResetRecoilState(systemSettingsStore)

  return (
    <Flex justify="space-between">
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
        <Button size="md" variant="outline" onClick={resetSystemSettings}>
          {t('cancel')}
        </Button>
        <Button size="md">{t('save_changes')}</Button>
      </Flex>
    </Flex>
  )
}
