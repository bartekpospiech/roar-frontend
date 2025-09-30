import { EditIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Button, Flex, Heading } from '@roar/ui'

export const SystemSettingsHeader = ({ onEdit }: { onEdit: () => void }): React.JSX.Element => {
  const { t } = useTranslation(['settings', 'translation'])

  return (
    <Flex justify="space-between" mt={4}>
      <Heading as="h1" fontSize="xl">
        {t('system_settings.title', { ns: 'settings' })}
      </Heading>
      <Button size="md" variant="outline" px={8} onClick={onEdit} fontWeight={'normal'}>
        <EditIcon color="transparent" /> {t('edit', { ns: 'translation' })}
      </Button>
    </Flex>
  )
}
