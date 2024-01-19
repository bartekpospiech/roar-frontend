'use client'

import { LanguageIcon } from '@roar/icons'
import { useParams } from 'next/navigation'

import { Box } from '../box/box'
import { Flex } from '../flex/flex'
import { MenuLink } from '../menu/menu-link'
import { Text } from '../text/text'

import { options } from './language-picker.schema'

export const LanguagePicker = () => {
  const { locale } = useParams<{ locale: string }>()
  return (
    <Box display="flex" alignItems="center">
      <MenuLink options={options} iconMr={2} closeOnSelect={true} gutter={16} placement="top-end" isLazy testId='lang-picker.button'>
        <Flex>
          <LanguageIcon color="gray.800" mr={1} />
          <Text textTransform="uppercase" color="gray.800" fontSize="xl">
            {locale}
          </Text>
        </Flex>
      </MenuLink>
    </Box>
  )
}
