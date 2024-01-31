import { Image } from '../image/image'
import { LinkOverlay } from '../link/link-overlay'

type LogoProps = {
  href?: string
  src?: string
}

export const Logo = ({ href = '/', src }: LogoProps) => (
  <LinkOverlay aria-label="Home" href={href}>
    <Image src={src} alt="CWM Logo" height={37} />
  </LinkOverlay>
)
