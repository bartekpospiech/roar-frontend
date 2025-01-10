import { useTranslation } from '@roar/locales'
import { Flex, Input, InputGroup, InputRightElement, Text } from '@roar/ui'

type ValidityTimeProps = {
  title: string
  value: number
  description?: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export const TimeReach = ({ title, description, value, onChange }: ValidityTimeProps): JSX.Element => {
  const { t } = useTranslation('settings')
  return (
    <Flex direction="column">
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
            value={value}
            onChange={onChange}
            onFocus={e => e.target.select()}
          />
          <InputRightElement ml={6}>
            <Text>{t('days')}</Text>
          </InputRightElement>
        </InputGroup>
      </Flex>
      {description && (
        <Text color="text.muted" fontSize="xs">
          {description}
        </Text>
      )}
    </Flex>
  )
}
