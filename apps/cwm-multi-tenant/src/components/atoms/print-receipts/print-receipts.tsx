import { useTranslation } from '@roar/locales'
import { Flex, Radio, RadioGroup, Text } from '@roar/ui'

type PrintReceiptsProps = {
  value: string
  onChange: (value: string) => void
}

export const PrintReceipts = ({ value, onChange }: PrintReceiptsProps): JSX.Element => {
  const { t } = useTranslation('settings')
  return (
    <Flex direction="column" mt={8} gap={4}>
      <Text fontSize="sm" fontWeight="semibold" color="black">
        {t('system_settings.print_receipts')}
      </Text>
      <RadioGroup
        name="print-receipts"
        value={value}
        onChange={onChange}
        display="flex"
        flexDirection="column"
        gap={4}
        defaultValue="separately"
      >
        <Radio value="separately" label={t('separately')} />
        <Radio value="combined" label={t('combined')} />
      </RadioGroup>
    </Flex>
  )
}
