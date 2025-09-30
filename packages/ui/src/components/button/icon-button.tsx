import { IconButton as ChakraIconButton, IconButtonProps as ChakraIconButtonProps } from '@chakra-ui/react'
import { ReactElement } from 'react'

type IconButtonProps = {
  icon: ReactElement
} & ChakraIconButtonProps

export const IconButton = ({ icon, ...ChakraIconButtonProps }: IconButtonProps): React.JSX.Element => (
  <ChakraIconButton colorScheme="{colors.brand}" {...ChakraIconButtonProps}>
    {icon}
  </ChakraIconButton>
)
