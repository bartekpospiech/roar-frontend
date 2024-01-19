'use client'
import { Flex, LanguagePicker, Logo, MenuLink, Text } from '@roar/ui'
import { useParams } from 'next/navigation'

import { options } from './header.schema'

export const Header = () => {
  const { locale } = useParams<{ locale: string }>()
  return (
    <Flex w={60} justify="space-between" align="center" data-testid="header">
      <Logo theme="dark" href={`/${locale}`} />
      <LanguagePicker />
      <MenuLink options={options} closeOnSelect={true} locale={locale}>
        <Text fontSize="md">About</Text>
      </MenuLink>
    </Flex>
  )
}
