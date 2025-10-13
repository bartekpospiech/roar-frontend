import { Link as ChakraLink, LinkProps as ChakraLinkProps } from '@chakra-ui/react'
import { Link as RouterLink, LinkProps as RouterLinkProps } from '@tanstack/react-router'
import { ReactNode } from 'react'

type LinkProps = {
  isExternal?: boolean
  href?: RouterLinkProps['to']
  children: ReactNode
  search?: RouterLinkProps['search']
} & ChakraLinkProps

export const Link = ({ href = '/', children, search, ...ChakraLinkProps }: LinkProps) => (
  <ChakraLink asChild {...ChakraLinkProps}>
    <RouterLink to={href} search={search}>
      {children}
    </RouterLink>
  </ChakraLink>
)
