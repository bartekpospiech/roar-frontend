import { useTranslation } from '@roar/locales'
import { Flex, RadioGroup, Text } from '@roar/ui'

type DeletePersonProps = {
  value: string
  onChange: (value: string) => void
}

export const DeletePerson = ({ value, onChange }: DeletePersonProps): React.JSX.Element => {
  const { t } = useTranslation('settings')
  return (
    <Flex direction="column" mt={8} gap={4}>
      <Text fontSize="sm" fontWeight="semibold" color="black">
        {t('delete_person')}
      </Text>
      <RadioGroup
        name="delete-person"
        value={value}
        onValueChange={onChange}
        display="flex"
        direction="column"
        gap={4}
        defaultValue="permanently"
        position="relative"
        items={items}
      />
    </Flex>
  )
}

const items = [
  { label: 'permanently', value: 'permanently' },
  { label: 'mark_as_deleted', value: 'mark_as_deleted' },
]
