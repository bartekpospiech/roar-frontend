import { LinkBox, LinkBoxProps } from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'
import { ReactNode } from 'react'

type LinkOverlayProps = {
  children: ReactNode
  isExternal?: boolean
  href?: string
  search?: { [key: string]: string | number }
} & LinkBoxProps

export const LinkOverlay = ({ href = '/', children, search, ...LinkOverlayProps }: LinkOverlayProps) => (
  <LinkBox asChild {...LinkOverlayProps}>
    <Link to={href} search={search}>
      {children}
    </Link>
  </LinkBox>
)
