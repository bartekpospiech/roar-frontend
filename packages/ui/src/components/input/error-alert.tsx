import { FlexProps } from '@chakra-ui/react'
import { ErrorAlertIcon } from '@roar/icons'
import { ReactNode } from 'react'

import { Flex } from '../flex/flex'

type ErrorAlertProps = {
  children: ReactNode
} & FlexProps

export const ErrorAlert = ({ children, ...rest }: ErrorAlertProps) => {
  return (
    <Flex
      align="center"
      gap={2}
      py={1}
      px={2}
      border="solid 1px {colors.red.200}"
      borderRadius="4px"
      bgColor="red.100"
      color="red.700"
      {...rest}
    >
      <ErrorAlertIcon color="error" fill="error" />
      {children}
    </Flex>
  )
}
