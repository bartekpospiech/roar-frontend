import { Flex, LanguagePicker, Logo, Menu, Text } from '@roar/ui'

import { options } from './header.schema'

export const Header = (): JSX.Element => (
  <Flex w={60} justify="space-between" align="center" data-testid="header">
    <Logo theme="dark" />
    <LanguagePicker />
    <Menu options={options}>
      <Text fontSize="md">About</Text>
    </Menu>
  </Flex>
)
