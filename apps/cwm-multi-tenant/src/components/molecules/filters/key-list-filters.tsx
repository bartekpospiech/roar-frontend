import { useTranslation } from '@roar/locales'
import { Button, Checkbox, Flex, Text, useCheckboxGroup, UseCheckboxGroupProps } from '@roar/ui'
import { useEffect } from 'react'

import { useTableFilters } from '@/hooks'

type KeyListFiltersProps = {
  status: string[]
  type: string[]
  setStatus: (status: string[]) => void
  setType: (type: string[]) => void
}

const typeCheckboxes = [
  { value: 'DYNAMIC', label: 'dynamic' },
  { value: 'QUARTZ', label: 'quartz' },
]

const statusCheckboxes = [
  { value: 'IN_STOCK', label: 'in_stock' },
  { value: 'LOST', label: 'lost' },
  { value: 'BROKEN', label: 'broken' },
  { value: 'HANDED_OUT', label: 'handed_out' },
]

export const KeyListFilters = ({ status, type, setStatus, setType }: KeyListFiltersProps) => {
  const { t } = useTranslation(['keys', 'translation'])

  const { setValue: setValueStatus, getItemProps: getStatusCheckboxProps } = useCheckboxGroup<UseCheckboxGroupProps>({
    defaultValue: status,
    onValueChange: (value: string[]) => {
      setStatus(value as string[])
    },
  })

  const { setValue: setValueType, getItemProps: getTypeCheckboxProps } = useCheckboxGroup<UseCheckboxGroupProps>({
    defaultValue: type,
    onValueChange: (value: string[]) => {
      setType(value as string[])
    },
  })

  useEffect(() => {
    setValueStatus(status)
    setValueType(type)
  }, [status, setValueStatus, setValueType, type])

  const handleClearFilters = () => {
    setStatus([])
    setType([])
  }

  const { handleSearch } = useTableFilters({ type, status })

  useEffect(() => {
    handleSearch()
  }, [type, status])

  return (
    <Flex direction="column" h="full">
      <Text fontSize="md" mb={2}>
        {t('key_type', { ns: 'keys' })}
      </Text>
      <hr />
      <Flex direction="column" gap={4} mt={4}>
        {typeCheckboxes.map(checkbox => (
          <Checkbox
            key={crypto.randomUUID()}
            {...getTypeCheckboxProps({ value: checkbox.value })}
            label={<Text color="blackAlpha.800">{t(checkbox.label.toLowerCase(), { ns: 'keys' })}</Text>}
          />
        ))}
      </Flex>

      <Text fontSize="md" mb={2} mt={8}>
        {t('status', { ns: 'keys' })}
      </Text>
      <hr />
      <Flex direction="column" gap={4} mt={4}>
        {statusCheckboxes.map(checkbox => (
          <Checkbox
            key={crypto.randomUUID()}
            {...getStatusCheckboxProps({ value: checkbox.value })}
            label={<Text color="blackAlpha.800">{t(checkbox.label.toLowerCase(), { ns: 'keys' })}</Text>}
          />
        ))}
      </Flex>
      <Button size="md" variant="outline" alignSelf="flex-end" mt="auto" onClick={handleClearFilters}>
        {t('clear_filters', { ns: 'translation' })}
      </Button>
    </Flex>
  )
}
