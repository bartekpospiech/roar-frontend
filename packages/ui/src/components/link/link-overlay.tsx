import { ReactNode } from 'react'
import { LinkBox, LinkBoxProps } from '@chakra-ui/react'
import Link from 'next/link'

type LinkOverlayProps = {
  children: ReactNode
  isExternal?: boolean
  as?: string
  href?: string
} & LinkBoxProps

export const LinkOverlay = ({ as = 'article', href = '/', children, ...LinkOverlayProps }: LinkOverlayProps) => (
  <LinkBox as={as} {...LinkOverlayProps}>
    <Link href={href} replace>
      {children}
    </Link>
  </LinkBox>
)
