import { Column, RowData } from '@tanstack/react-table'

import { Box } from '../box/box'
import { Flex } from '../flex/flex'
import { RadioGroup } from '../radio/radio-group'
import { Switch } from '../switch/switch'
import { Text } from '../typography/text'

type TableCustomizeProps<TData> = {
  density: 'sm' | 'md' | 'lg'
  setDensity: (value: 'sm' | 'md' | 'lg') => void
  tableColumns: Column<TData>[]
}

export const TableCustomize = <T extends RowData>({ tableColumns, density, setDensity }: TableCustomizeProps<T>) => {
  const handleDensityChange = (arg: string | { value: string | null }): void => {
    const value = typeof arg === 'string' ? arg : (arg.value ?? '')

    if (value === 'sm' || value === 'md' || value === 'lg') {
      setDensity(value)
    }
  }
  return (
    <Box>
      <Text fontSize="md" mb={2}>
        Density in table
      </Text>
      <hr />
      <Text fontSize="sm" my={3}>
        This will change the font size and number of elements showing
      </Text>
      <Box mt={6} mb={8}>
        <RadioGroup
          name="validity"
          value={density}
          onValueChange={handleDensityChange}
          display="flex"
          direction="column"
          gap={4}
          defaultValue="always"
          items={items}
        />
      </Box>
      <Text fontSize="md" mb={2}>
        Columns in table
      </Text>
      <hr />
      <Box pt={4}>
        {tableColumns
          .filter(column => column.columnDef.enableSorting !== false || column.columnDef.meta?.optional)
          .map(column => (
            <Flex key={column.id} direction="column">
              <Flex alignItems="center" gap={2}>
                <Switch
                  checked={column.getIsVisible()}
                  data-testid={`column-toggle-${column.id}`}
                  size="lg"
                  onCheckedChange={checked => column.toggleVisibility(checked)}
                  label={column.columnDef.header?.toString()}
                />
              </Flex>
            </Flex>
          ))}
      </Box>
    </Box>
  )
}

const items = [
  { label: 'Compact', value: 'sm' },
  { label: 'Normal', value: 'md' },
  { label: 'Comfy', value: 'lg' },
]
