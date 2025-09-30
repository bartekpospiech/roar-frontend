import { LinkBox, LinkBoxProps } from '@chakra-ui/react'
import { ReactNode } from 'react'
import { Link } from 'react-router'

type LinkOverlayProps = {
  children: ReactNode
  isExternal?: boolean
  as?: string
  href?: string
} & LinkBoxProps

export const LinkOverlay = ({
  as = 'article',
  href = '/',
  children,
  ...LinkOverlayProps
}: LinkOverlayProps): React.JSX.Element => (
  <LinkBox as={as} {...LinkOverlayProps}>
    <Link to={href}>{children}</Link>
  </LinkBox>
)
