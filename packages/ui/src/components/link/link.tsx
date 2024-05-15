import { Link as ChakraLink, LinkProps as ChakraLinkProps } from '@chakra-ui/react'
import { ReactNode } from 'react'
import { Link as RouterLink, LinkProps as RouterLinkProps } from 'react-router-dom'

type LinkProps = {
  isExternal?: boolean
  href?: RouterLinkProps['to']
  children: ReactNode
} & ChakraLinkProps

export const Link = ({ isExternal = false, href, children, ...ChakraLinkProps }: LinkProps): JSX.Element => (
  <ChakraLink to={href} as={RouterLink} isExternal={isExternal} {...ChakraLinkProps}>
    {children}
  </ChakraLink>
)
