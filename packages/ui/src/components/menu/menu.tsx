import {
  As,
  Menu as ChakraMenu,
  MenuProps as ChakraMenuProps,
  MenuButton,
  MenuItemOption,
  MenuList,
  MenuOptionGroup,
} from '@chakra-ui/react'
import { CheckIcon } from '@roar/icons'
import { Button } from '@roar/ui-v2'
import { ReactNode } from 'react'

import { Icon } from '../icon/icon'

type MenuProps = {
  children: ReactNode
  options?: {
    label: string
    id: string
    value: string
    icon?: As
    testId?: string
    isDisabled?: boolean
  }[]
  title?: string
  autoSelect?: boolean
  type?: 'checkbox' | 'radio'
  variant?: 'simple' | 'grey'
  closeOnSelect?: boolean
  iconMr?: number
  testId?: string
  translationNamespace?: string
  value?: string | string[]
  color?: string
  onChange?: (value: string | string[]) => void
  menuButton?: boolean
  isDisabled?: boolean
} & ChakraMenuProps

export const Menu = ({
  children,
  options,
  title,
  type,
  iconMr,
  variant = 'simple',
  closeOnSelect = false,
  value,
  color = 'blackAlpha.700',
  autoSelect = false,
  onChange,
  testId,
  menuButton,
  isDisabled,
  ...ChakraMenuProps
}: MenuProps): JSX.Element => (
  <ChakraMenu
    matchWidth={menuButton}
    closeOnSelect={closeOnSelect}
    autoSelect={autoSelect}
    isLazy
    {...ChakraMenuProps}
    variant={variant}
  >
    <MenuButton
      data-testid={testId}
      {...(menuButton
        ? { as: Button, variant: 'outline', size: 'md', 'data-menu-button': true, disabled: isDisabled, w: 'full' }
        : { color })}
    >
      {children}
    </MenuButton>
    <MenuList minWidth={menuButton ? 'unset' : undefined}>
      <MenuOptionGroup title={title} type={type} onChange={onChange} value={value}>
        {options?.map(({ id, value, label, icon, testId, isDisabled }) => (
          <MenuItemOption
            key={id}
            value={value}
            isDisabled={isDisabled}
            icon={menuButton ? null : icon ? null : <CheckIcon w={4} h={4} />}
            data-testid={testId}
          >
            {icon ? <Icon icon={icon} mr={iconMr} /> : null}
            {label}
          </MenuItemOption>
        ))}
      </MenuOptionGroup>
    </MenuList>
  </ChakraMenu>
)
