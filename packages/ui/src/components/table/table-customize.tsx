import { Switch } from '@chakra-ui/react'

import { Box } from '../box/box'
import { Flex } from '../flex/flex'
import { Radio } from '../radio/radio'
import { RadioGroup } from '../radio/radio-group'
import { Text } from '../text/text'

type TableCustomizeProps = {
  density: string
  setDensity: (value: string) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  tableColumns: any[]
}

export const TableCustomize = ({ tableColumns, density, setDensity }: TableCustomizeProps): JSX.Element => (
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
        onChange={setDensity}
        display="flex"
        flexDirection="column"
        gap={4}
        defaultValue="always"
      >
        <Radio value="sm" label="Compact" />
        <Radio value="md" label="Normal" />
        <Radio value="lg" label="Comfy" />
      </RadioGroup>
    </Box>
    <Text fontSize="md" mb={2}>
      Columns in table
    </Text>
    <hr />
    <Box pt={4}>
      {tableColumns
        .filter(column => column.columnDef.enableSorting !== false)
        .map(column => (
          <Flex key={column.id} direction="column">
            <Flex alignItems="center" gap={2}>
              <Switch
                isChecked={column.getIsVisible()}
                onChange={column.getToggleVisibilityHandler()}
                my={3}
                size="lg"
                color={column.getIsVisible() ? 'brand.400' : 'blackAlpha.400'}
              />
              <Text>{column.columnDef.header}</Text>
            </Flex>
          </Flex>
        ))}
    </Box>
  </Box>
)
