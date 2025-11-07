import { ChevronDownIcon, LanguageIcon } from '@roar/icons'
import { forwardRef } from 'react'

import { Box } from '../box/box'
import { Button } from '../button/button'
import { Menu } from '../menu/menu'
import { Text } from '../typography/text'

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

export const LanguagePicker = forwardRef<HTMLDivElement, LangPickerprops>(
  ({ options, selectedOption, langString = 'Language', onChange }, ref) => {
    return (
      <Box ref={ref} display="flex" alignItems="center">
        <Menu
          options={options}
          value={selectedOption}
          onChange={onChange}
          positioning={{ placement: 'top-end' }}
          lazyMount
          data-testid="lang-picker.button"
          maxH="400px"
        >
          <Button variant="plain" display="flex" p={0} gap={0} data-testid="picker-button">
            <LanguageIcon mr={1} />
            <Text color="blackAlpha.800" fontWeight="bold" fontSize="sm">
              {langString}
            </Text>
            <ChevronDownIcon ml={2} mt={0.5} fill="primary.light" w={5} h={5} />
          </Button>
        </Menu>
      </Box>
    )
  }
)

LanguagePicker.displayName = 'LanguagePicker'
