import { useTranslation } from '@roar/locales'
import { Flex, Radio, RadioGroup, Text, Tooltip } from '@roar/ui'

type DeletePersonProps = {
  value: string
  onChange: (value: string) => void
}

export const DeletePerson = ({ value, onChange }: DeletePersonProps): JSX.Element => {
  const { t } = useTranslation('settings')
  return (
    <Flex direction="column" mt={8} gap={4}>
      <Text fontSize="sm" fontWeight="semibold" color="black">
        {t('delete_person')}
      </Text>
      <RadioGroup
        name="delete-person"
        value={value}
        onChange={onChange}
        display="flex"
        flexDirection="column"
        gap={4}
        defaultValue="permanently"
        position="relative"
      >
        <Radio value="permanently" label={t('permanently')} />
        <Tooltip
          label={t('system_settings.mark_as_deleted_description')}
          placement="bottom-start"
          openDelay={300}
          offset={[0, 12]}
          fontSize="sm"
        >
          <Radio value="mark_as_deleted" label={t('mark_as_deleted')} isDisabled />
        </Tooltip>
      </RadioGroup>
    </Flex>
  )
}
