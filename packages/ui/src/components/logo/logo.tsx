import { Image } from '../image/image'
import { LinkOverlay } from '../link/link-overlay'

import logoDark from './logo-dark.svg'
import logoLight from './logo-light.svg'

type LogoProps = {
  theme: 'light' | 'dark'
  href?: string
}

const logo = {
  light: logoLight,
  dark: logoDark,
}

export const Logo = ({ theme = 'dark', href }: LogoProps) => (
  <LinkOverlay aria-label="Home" href={href}>
    <Image src={theme === 'dark' ? logo['dark'] : logo['light']} alt="CWM Logo" height={37} />
  </LinkOverlay>
)
