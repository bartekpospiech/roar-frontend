import { Menu as ChakraMenu, MenuRootProps } from '@chakra-ui/react'
import { CheckIcon } from '@roar/icons'
import { FC, ReactNode } from 'react'

import { Portal } from '../portal/portal'

export interface MenuProps extends MenuRootProps {
  children: ReactNode
  options?: {
    label: string
    id: string
    value: string
    icon?: FC<{ w: number; h: number }>
    testId?: string
    isDisabled?: boolean
  }[]
  testId?: string
  type?: 'radio'
  value?: string
  onChange?: (value: string) => void
  unsetMinWidth?: boolean
  maxH?: string | number
}

export const Menu = (props: MenuProps) => {
  const { children, options, testId, type, value, onChange, unsetMinWidth, maxH, ...rest } = props

  return (
    <ChakraMenu.Root onSelect={({ value }: { value: string }) => onChange?.(value)} {...rest}>
      <ChakraMenu.Trigger asChild data-testid={testId}>
        {children}
      </ChakraMenu.Trigger>
      <Portal>
        <ChakraMenu.Positioner>
          <ChakraMenu.Content minW={unsetMinWidth ? 'unset' : undefined} maxH={maxH}>
            {type === 'radio' ? (
              <ChakraMenu.RadioItemGroup value={value}>
                {options?.map(({ id, label, value, testId, isDisabled }) => (
                  <ChakraMenu.RadioItem key={id} value={value} data-testid={testId} disabled={isDisabled}>
                    <ChakraMenu.ItemIndicator asChild>
                      <CheckIcon w={4} h={4} />
                    </ChakraMenu.ItemIndicator>
                    {label}
                  </ChakraMenu.RadioItem>
                ))}
              </ChakraMenu.RadioItemGroup>
            ) : (
              <ChakraMenu.ItemGroup>
                {options?.map(({ id, value, label, icon: OptionIcon, testId, isDisabled }) => (
                  <ChakraMenu.Item key={id} value={value} data-testid={testId} disabled={isDisabled}>
                    {OptionIcon && <OptionIcon w={8} h={8} />}
                    {label}
                  </ChakraMenu.Item>
                ))}
              </ChakraMenu.ItemGroup>
            )}
          </ChakraMenu.Content>
        </ChakraMenu.Positioner>
      </Portal>
    </ChakraMenu.Root>
  )
}
