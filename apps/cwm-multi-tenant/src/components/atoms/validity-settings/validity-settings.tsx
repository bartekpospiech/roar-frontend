import { useTranslation } from '@roar/locales'
import { Flex, Radio, RadioGroup, Text } from '@roar/ui'

type ValiditySettingsProps = {
  value: string
  onChange: (value: string) => void
}

export const ValiditySettings = ({ value, onChange }: ValiditySettingsProps): JSX.Element => {
  const { t } = useTranslation('settings')
  return (
    <Flex direction="column" mt={8} gap={4}>
      <Text fontSize="sm" fontWeight="semibold" color="black">
        {t('system_settings.validity_settings')}
      </Text>
      <RadioGroup
        name="validity"
        value={value}
        onChange={onChange}
        display="flex"
        flexDirection="column"
        gap={4}
        defaultValue="always"
      >
        <Radio value="always" label={t('always_active')} />
        <Radio value="inactive" label={t('inactive')} />
        <Radio value="custom" label={t('active_between_dates')} />
      </RadioGroup>
    </Flex>
  )
}
