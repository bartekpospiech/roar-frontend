import { Link as ChakraLink, LinkProps as ChakraLinkProps } from '@chakra-ui/react'
import { Link as RouterLink, LinkProps as RouterLinkProps } from 'react-router-dom'
import { ReactNode } from 'react'

type LinkProps = {
  isExternal?: boolean
  href?: RouterLinkProps['to']
  children: ReactNode
} & ChakraLinkProps

export const Link = ({ isExternal = false, href, children, ...ChakraLinkProps }: LinkProps) => (
  <ChakraLink to={href} as={RouterLink} isExternal={isExternal} {...ChakraLinkProps}>
    {children}
  </ChakraLink>
)
