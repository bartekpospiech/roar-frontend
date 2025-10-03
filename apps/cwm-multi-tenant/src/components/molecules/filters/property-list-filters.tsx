import { useTranslation } from '@roar/locales'
import { Button, Checkbox, Flex, Text, useCheckboxGroup, UseCheckboxGroupProps } from '@roar/ui'
import { useEffect } from 'react'

import { useTableFilters } from '@/hooks'

type PropertyListFiltersProps = {
  status?: string[]
  setStatus: (value: string[]) => void
}

const statusCheckboxes = [
  { value: 'IN_STOCK', label: 'in_stock' },
  { value: 'HANDED_OUT', label: 'handed_out' },
]

export const PropertyListFilters = ({ status = [], setStatus }: PropertyListFiltersProps) => {
  const { t } = useTranslation(['properties', 'translation'])

  const { setValue: setValueStatus, getItemProps: getStatusCheckboxProps } = useCheckboxGroup<UseCheckboxGroupProps>({
    defaultValue: status,
    onValueChange: (value: string[]) => {
      setStatus(value as string[])
    },
  })

  useEffect(() => {
    setValueStatus(status)
  }, [status, setValueStatus])

  const handleClearFilters = () => {
    setStatus([])
  }

  const { handleSearch } = useTableFilters({ status })

  useEffect(() => {
    handleSearch()
  }, [status])

  return (
    <Flex direction="column" h="full">
      <Text fontSize="md" mb={2} mt={8}>
        {t('status', { ns: 'properties' })}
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
      <Button alignSelf="flex-end" size="md" variant="outline" mt="auto" onClick={handleClearFilters}>
        {t('clear_filters', { ns: 'translation' })}
      </Button>
    </Flex>
  )
}
