import { Menu as ChakraMenu, MenuRootProps } from '@chakra-ui/react'
import { ReactNode } from 'react'

import { Portal } from '../portal/portal'

type MenuLinkProps = {
  children: ReactNode
  options?: {
    label: string
    id: string
    href: string
    testId?: string
  }[]
  testId?: string
} & MenuRootProps

export const MenuLink = ({ children, options, testId, ...rest }: MenuLinkProps): React.JSX.Element => (
  <ChakraMenu.Root {...rest}>
    <ChakraMenu.Trigger asChild data-test-id={testId}>
      {children}
    </ChakraMenu.Trigger>
    <Portal>
      <ChakraMenu.Positioner>
        <ChakraMenu.Content>
          {options?.map(({ id, href, label, testId }) => (
            <ChakraMenu.Item key={id} value={label} data-testid={testId} asChild>
              <a href={href}>{label}</a>
            </ChakraMenu.Item>
          ))}
        </ChakraMenu.Content>
      </ChakraMenu.Positioner>
    </Portal>
  </ChakraMenu.Root>
)
