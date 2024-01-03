import { ReactNode } from 'react'
import {
  Menu as ChakraMenu,
  MenuList,
  MenuButton,
  MenuItemOption,
  MenuProps as ChakraMenuProps,
  MenuOptionGroup,
  As,
} from '@chakra-ui/react'
import { CheckIcon } from '@roar/icons'

import { Icon } from '../icon/icon'

type MenuProps = {
  children: ReactNode
  options?: {
    label: string
    id: string
    value: string
    icon?: As
    testId?: string
  }[]
  title?: string
  autoSelect?: boolean
  type?: 'checkbox' | 'radio'
  closeOnSelect?: boolean
  iconMr?: number
  testId?: string
  translationNamespace?: string
  value?: string | string[]
  color?: string
  onChange?: (value: string | string[]) => void
} & ChakraMenuProps

export const Menu = ({
  children,
  options,
  title,
  type,
  iconMr,
  closeOnSelect = false,
  value,
  color = 'blackAlpha.700',
  autoSelect = false,
  onChange,
  testId,
  ...ChakraMenuProps
}: MenuProps) => {
  return (
    <ChakraMenu closeOnSelect={closeOnSelect} autoSelect={autoSelect} isLazy {...ChakraMenuProps}>
      <MenuButton data-testid={testId} color={color}>
        {children}
      </MenuButton>
      <MenuList>
        <MenuOptionGroup title={title} type={type} onChange={onChange} value={value}>
          {options?.map(({ id, value, label, icon }) => (
            <MenuItemOption key={id} value={value} icon={icon ? null : <CheckIcon w={4} h={4} />} data-testid={testId}>
              {icon && <Icon icon={icon} mr={iconMr} />}
              {label}
            </MenuItemOption>
          ))}
        </MenuOptionGroup>
      </MenuList>
    </ChakraMenu>
  )
}
