import { useTranslation } from '@roar/locales'
import { Box, Button, Checkbox, CheckboxGroup, Flex, Text } from '@roar/ui'
import { TableSingleFilter } from '@roar/utils'

type TableFiltersProps = {
  options: {
    id: string
    label: string
    name: string
    values: {
      id: string
      label: string
      value: string
    }[]
  }[]
  onFilterChange: (filter: TableSingleFilter[]) => void
  activeFilter: TableSingleFilter[]
}

export const TableFilters = ({ options, activeFilter, onFilterChange }: TableFiltersProps) => {
  const { t } = useTranslation(['cylinders', 'translation'])

  const getFilterValues = (name: string) => activeFilter.find(single => single.name === name)?.values

  const handleFilterValueChange = (name: string, values: string[]) =>
    onFilterChange([...activeFilter.filter(single => single.name !== name), { name, values }])

  const handleClearFilters = () => onFilterChange([])

  return (
    <Flex direction="column" h="full" gap={8}>
      {options.map(({ id, label, name, values }) => (
        <Box key={id}>
          <Text fontSize="md" mb={2}>
            {label}
          </Text>
          <Flex direction="column" gap={4} mt={4}>
            <CheckboxGroup
              value={getFilterValues(name)}
              onValueChange={values => handleFilterValueChange(name, values)}
            >
              {values.map(({ id: valueId, label: valueLabel, value }) => (
                <Checkbox key={valueId} value={value} label={<Text color="blackAlpha.800">{valueLabel}</Text>} />
              ))}
            </CheckboxGroup>
          </Flex>
        </Box>
      ))}
      <Button size="md" variant="outline" alignSelf="flex-end" mt="auto" onClick={handleClearFilters}>
        {t('clear_filters', { ns: 'translation' })}
      </Button>
    </Flex>
  )
}
