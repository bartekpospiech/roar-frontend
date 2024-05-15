import { IconButton as ChakraIconButton, IconButtonProps as ChakraIconButtonProps } from '@chakra-ui/react'
import { ReactElement } from 'react'

import { Spinner } from '../spinner/spinner'

type IconButtonProps = {
  icon: ReactElement
  size?: 'xs' | 'sm' | 'md' | 'lg'
  isLoading?: boolean
} & ChakraIconButtonProps

export const IconButton = ({
  icon,
  size,
  isLoading = false,
  ...ChakraIconButtonProps
}: IconButtonProps): JSX.Element => (
  <ChakraIconButton
    colorScheme="brand"
    icon={icon}
    size={size}
    isLoading={isLoading}
    spinner={<Spinner size="sm" />}
    {...ChakraIconButtonProps}
  />
)
