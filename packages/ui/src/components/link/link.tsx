import { Link as ChakraLink, LinkProps as ChakraLinkProps } from '@chakra-ui/react'
import { ReactNode } from 'react'
import { Link as RouterLink, LinkProps as RouterLinkProps } from 'react-router'

type LinkProps = {
  isExternal?: boolean
  href?: RouterLinkProps['to']
  children: ReactNode
} & ChakraLinkProps

export const Link = ({ href, children, ...ChakraLinkProps }: LinkProps): React.JSX.Element => (
  <ChakraLink href={href} as={RouterLink} {...ChakraLinkProps}>
    {children}
  </ChakraLink>
)
