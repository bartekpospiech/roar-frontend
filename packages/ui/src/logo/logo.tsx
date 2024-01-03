import { LinkOverlay } from '../link-overlay/link-overlay'
import { Image } from '../image/image'

import logo from './logo.svg'

export const Logo = () => (
  <LinkOverlay aria-label="Home">
    <Image src={logo} alt="CWM" />
  </LinkOverlay>
)
