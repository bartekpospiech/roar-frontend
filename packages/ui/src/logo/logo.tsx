import { LinkOverlay } from '../link-overlay/link-overlay'
import { Image } from '../image/image'

import logoLight from './logo-light.svg'
import logoDark from './logo-dark.svg'

type LogoProps = {
  theme: 'light' | 'dark'
}

const logo = {
  light: logoLight,
  dark: logoDark,
}

export const Logo = ({ theme = 'dark' }: LogoProps) => (
  <LinkOverlay aria-label="Home">
    <Image src={theme === 'dark' ? logo['dark'] : logo['light']} alt="CWM Logo" />
  </LinkOverlay>
)
