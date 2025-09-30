import { useTranslation } from '@roar/locales'
import { Flex, RadioGroup, Text } from '@roar/ui'

type PrintReceiptsProps = {
  value: string
  onChange: (value: string) => void
}

export const PrintReceipts = ({ value, onChange }: PrintReceiptsProps): React.JSX.Element => {
  const { t } = useTranslation('settings')
  return (
    <Flex direction="column" mt={8} gap={4}>
      <Text fontSize="sm" fontWeight="semibold" color="black">
        {t('system_settings.print_receipts')}
      </Text>
      <RadioGroup
        name="print-receipts"
        value={value}
        onValueChange={onChange}
        display="flex"
        direction="column"
        gap={4}
        defaultValue="separately"
        items={items}
      />
    </Flex>
  )
}

const items = [
  { label: 'separately', value: 'separately' },
  { label: 'combined', value: 'combined' },
]
