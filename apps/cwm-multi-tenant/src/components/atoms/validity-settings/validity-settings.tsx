import { useTranslation } from '@roar/locales'
import { Flex, RadioGroup, Text } from '@roar/ui'

type ValiditySettingsProps = {
  value: string
  onChange: (value: string) => void
}

export const ValiditySettings = ({ value, onChange }: ValiditySettingsProps): React.JSX.Element => {
  const { t } = useTranslation('settings')
  return (
    <Flex direction="column" mt={8} gap={4}>
      <Text fontSize="sm" fontWeight="semibold" color="black">
        {t('system_settings.validity_settings')}
      </Text>
      <RadioGroup
        name="validity"
        value={value}
        onValueChange={onChange}
        display="flex"
        direction="column"
        gap={4}
        defaultValue="always"
        items={items}
      />
    </Flex>
  )
}

const items = [
  { label: 'always', value: 'always_active' },
  { label: 'inactive', value: 'inactive' },
  { label: 'custom', value: 'active_between_dates' },
]
