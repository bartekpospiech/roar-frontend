import { LanguageIcon } from '@roar/icons'

import { Box } from '../box/box'
import { Flex } from '../flex/flex'
import { Menu } from '../menu/menu'
import { Text } from '../text/text'

type LangPickerprops = {
  options: {
    label: string
    value: string
    id: string
    icon: React.FC
    testId: string
  }[]
  selectedOption: string
  onChange?: (value: string | string[]) => void
}

export const LanguagePicker = ({ options, selectedOption, onChange }: LangPickerprops): JSX.Element => {
  return (
    <Box display="flex" alignItems="center">
      <Menu
        options={options}
        iconMr={2}
        value={selectedOption}
        onChange={onChange}
        closeOnSelect={true}
        gutter={16}
        placement="top-end"
        isLazy
        testId="lang-picker.button"
      >
        <Flex>
          <LanguageIcon color="gray.800" mr={1} />
          <Text textTransform="uppercase" color="gray.800" fontSize="xl">
            {selectedOption}
          </Text>
        </Flex>
      </Menu>
    </Box>
  )
}
