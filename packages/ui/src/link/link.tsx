import { Link as ChakraLink, LinkProps as ChakraLinkProps } from '@chakra-ui/react'
import NextLink from 'next/link'
import { ReactNode } from 'react'

import type { LinkProps as NextLinkProps } from 'next/link'

type LinkProps = {
  isExternal?: boolean
  href?: NextLinkProps['href']
  children: ReactNode
  prefetch?: NextLinkProps['prefetch']
} & ChakraLinkProps

export const Link = ({ isExternal = false, href, prefetch = false, children, ...ChakraLinkProps }: LinkProps) => (
  <ChakraLink href={href} as={NextLink} isExternal={isExternal} prefetch={prefetch} {...ChakraLinkProps}>
    {children}
  </ChakraLink>
)
