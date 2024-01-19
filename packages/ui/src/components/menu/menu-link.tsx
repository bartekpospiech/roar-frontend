import { As, Menu as ChakraMenu, MenuProps as ChakraMenuProps, MenuButton, MenuItem, MenuList } from '@chakra-ui/react'
import { ReactNode } from 'react'

import { Icon } from '../icon/icon'
import { LinkOverlay } from '../link/link-overlay'

type MenuLinkProps = {
  children: ReactNode
  options?: {
    label: string
    id: string
    href: string
    icon?: As
    testId?: string
  }[]
  autoSelect?: boolean
  closeOnSelect?: boolean
  iconMr?: number
  testId?: string
  color?: string
  locale?: string
} & ChakraMenuProps

export const MenuLink = ({
  children,
  options,
  iconMr,
  closeOnSelect = false,
  color = 'blackAlpha.700',
  autoSelect = false,
  locale,
  testId,
  ...ChakraMenuProps
}: MenuLinkProps) => (
  <ChakraMenu closeOnSelect={closeOnSelect} autoSelect={autoSelect} isLazy {...ChakraMenuProps}>
    <MenuButton data-testid={testId} color={color}>
      {children}
    </MenuButton>
    <MenuList>
      {options?.map(({ id, label, icon, href, testId }) => (
        <LinkOverlay key={id} href={locale ? `/${locale}/${href}` : `/${href}`} _hover={{ textDecoration: 'none' }}>
          <MenuItem data-testid={testId}>
            {icon && <Icon icon={icon} mr={iconMr} />}
            {label}
          </MenuItem>
        </LinkOverlay>
      ))}
    </MenuList>
  </ChakraMenu>
)
