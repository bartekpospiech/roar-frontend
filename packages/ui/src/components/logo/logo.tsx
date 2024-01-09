import { Image } from '../image/image'
import { LinkOverlay } from '../link/link-overlay'

import logoDark from './logo-dark.svg'
import logoLight from './logo-light.svg'

type LogoProps = {
  theme: 'light' | 'dark'
}

const logo = {
  light: logoLight,
  dark: logoDark,
}

export const Logo = ({ theme = 'dark' }: LogoProps) => (
  <LinkOverlay aria-label="Home">
    <Image src={theme === 'dark' ? logo['dark'] : logo['light']} alt="CWM Logo" height={37} />
  </LinkOverlay>
)
