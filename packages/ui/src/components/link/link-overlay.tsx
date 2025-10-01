import { LinkBox, LinkBoxProps } from '@chakra-ui/react'
import { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type LinkOverlayProps = {
  children: ReactNode
  isExternal?: boolean
  href?: string
} & LinkBoxProps

export const LinkOverlay = ({ href = '/', children, ...LinkOverlayProps }: LinkOverlayProps): JSX.Element => (
  <LinkBox asChild {...LinkOverlayProps}>
    <Link to={href}>{children}</Link>
  </LinkBox>
)
