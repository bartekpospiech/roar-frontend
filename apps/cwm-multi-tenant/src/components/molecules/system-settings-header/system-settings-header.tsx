import { useTranslation } from '@roar/locales'
import { Button, Flex, Heading, Text } from '@roar/ui'

export const SystemSettingsHeader = () => {
  const { t } = useTranslation()
  return (
    <Flex justify="space-between">
      <Flex direction="column" gap={3}>
        <Heading as="h1" fontSize="2xl">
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
        <Button size="md" variant="outline">
          {t('cancel')}
        </Button>
        <Button size="md">{t('save_changes')}</Button>
      </Flex>
    </Flex>
  )
}
