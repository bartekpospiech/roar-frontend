import { ChevronDownIcon, LanguageIcon } from '@roar/icons'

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
  langString?: string
  selectedOption: string
  onChange?: (value: string | string[]) => void
}

export const LanguagePicker = ({
  options,
  selectedOption,
  langString = 'Language',
  onChange,
}: LangPickerprops): JSX.Element => {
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
          <LanguageIcon mr={1} />
          <Text color="blackAlpha.800" fontWeight="bold" fontSize="sm">
            {langString}
          </Text>
          <ChevronDownIcon ml={2} mt={0.5} fill="primary.light" w={5} h={5} />
        </Flex>
      </Menu>
    </Box>
  )
}
