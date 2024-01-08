'use client'

import { LanguageIcon } from '@roar/icons'
import { useState } from 'react'

import { Box } from '../box/box'
import { Flex } from '../flex/flex'
import { Menu } from '../menu/menu'
import { Text } from '../text/text'

import { options } from './language-picker.schema'

export const LanguagePicker = () => {
  const [selectedOption, setSelectedOption] = useState<string>('en')

  return (
    <Box display="flex" alignItems="center">
      <Menu
        options={options}
        value={selectedOption}
        onChange={value => setSelectedOption(value as string)}
        iconMr={2}
        closeOnSelect={true}
        translationNamespace="translation"
        gutter={16}
        placement="top-end"
        isLazy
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
