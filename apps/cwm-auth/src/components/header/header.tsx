'use client'

import { Flex, LanguagePicker, Logo, MenuLink, Text } from '@roar/ui'
import { useParams } from 'next/navigation'

import { ResetPinForm } from '@/components'

import { options } from './header.schema'

export const Header = () => {
  const { locale } = useParams<{ locale: string }>()

  return (
    <Flex align="center" data-testid="header" gap={8}>
      <Logo theme="dark" href={`/${locale}`} />
      <LanguagePicker />
      <MenuLink options={options} closeOnSelect={true} locale={locale}>
        <Text fontSize="md">About</Text>
      </MenuLink>
      <ResetPinForm />
    </Flex>
  )
}
