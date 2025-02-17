import { IconButton as ChakraIconButton, IconButtonProps as ChakraIconButtonProps } from '@chakra-ui-v3/react'
import { ReactElement } from 'react'

type IconButtonProps = {
  icon: ReactElement
} & ChakraIconButtonProps

export const IconButton = ({ icon, ...ChakraIconButtonProps }: IconButtonProps): JSX.Element => (
  <ChakraIconButton colorScheme="{colors.brand}" {...ChakraIconButtonProps}>
    {icon}
  </ChakraIconButton>
)
