import { Flex, LanguagePicker, Logo, MenuLink, Text } from '@roar/ui'

import { ResetPinForm } from '@/components'

import { options } from './header.schema'

import logo from '/assets/logo-dark.svg'

export const Header = () => {
  return (
    <Flex align="center" data-testid="header" gap={8}>
      <Logo href="/" src={logo} />
      <LanguagePicker />
      <MenuLink options={options} closeOnSelect={true} locale="/">
        <Text fontSize="md">About</Text>
      </MenuLink>
      <ResetPinForm />
    </Flex>
  )
}
