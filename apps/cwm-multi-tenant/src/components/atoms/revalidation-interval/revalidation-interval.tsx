import { useTranslation } from '@roar/locales'
import { Checkbox, Flex, Input, InputGroup, InputRightElement, Text } from '@roar/ui'

type RevalidationIntervalProps = {
  title: string
  checked: boolean
  onChecked: () => void
  onDaysChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onHoursChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onMinutesChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  isDisabled: boolean
  value: { days: number; hours: number; minutes: number }
}

export const RevalidationInterval = ({
  title,
  checked,
  onChecked,
  isDisabled,
  onDaysChange,
  onHoursChange,
  onMinutesChange,
  value,
}: RevalidationIntervalProps): JSX.Element => {
  const { t } = useTranslation('settings')
  return (
    <>
      <Flex gap={4} mb={4}>
        <Text fontSize="sm" fontWeight="semibold">
          {title}
        </Text>
        <Checkbox size="lg" isChecked={checked} onChange={onChecked} />
      </Flex>
      <Flex align="center" mb={16}>
        <Text fontSize="sm">{t('system_settings.revalidation_interval')}</Text>
        <InputGroup w="max-content" ml={4}>
          <Input
            id="days"
            variant="outline"
            size="md"
            w={12}
            type="number"
            px={2}
            textAlign="center"
            min={0}
            isDisabled={isDisabled}
            value={value.days > 730 ? 730 : value.days}
            onChange={onDaysChange}
            onFocus={e => e.target.select()}
          />
          <InputRightElement>
            <Text>{t('days')}</Text>
          </InputRightElement>

          <Input
            id="hours"
            variant="outline"
            size="md"
            w={12}
            type="number"
            px={2}
            textAlign="center"
            min={0}
            isDisabled={isDisabled}
            value={value.hours > 23 ? 23 : value.hours}
            onChange={onHoursChange}
            onFocus={e => e.target.select()}
          />
          <InputRightElement>
            <Text>{t('hours')}</Text>
          </InputRightElement>

          <Input
            id="minutes"
            variant="outline"
            size="md"
            w={12}
            type="number"
            px={2}
            textAlign="center"
            min={0}
            isDisabled={isDisabled}
            value={value.minutes > 59 ? 59 : value.minutes}
            onChange={onMinutesChange}
            onFocus={e => e.target.select()}
          />
          <InputRightElement>
            <Text>{t('minutes')}</Text>
          </InputRightElement>
        </InputGroup>
      </Flex>
    </>
  )
}
