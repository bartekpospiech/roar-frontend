import { useTranslation } from '@roar/locales'
import { Flex, Input, InputGroup, InputRightElement, Text } from '@roar/ui'

type ValidityTimeProps = {
  title: string
  value: number
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export const ValidityTime = ({ title, value, onChange }: ValidityTimeProps) => {
  const { t } = useTranslation()
  return (
    <>
      <Flex align="center">
        <Text fontSize="sm" fontWeight="semibold">
          {title}
        </Text>
        <InputGroup w="fit-content" ml={6}>
          <Input
            id="days"
            variant="outline"
            size="md"
            w={12}
            type="number"
            px={2}
            textAlign="center"
            min={0}
            value={value > 730 ? 730 : value}
            onChange={onChange}
            onFocus={e => e.target.select()}
          />
          <InputRightElement ml={6}>
            <Text>{t('days')}</Text>
          </InputRightElement>
        </InputGroup>
      </Flex>
      <Text color="text.muted" fontSize="xs">
        ({t('system_settings.zero_time')})
      </Text>
    </>
  )
}
