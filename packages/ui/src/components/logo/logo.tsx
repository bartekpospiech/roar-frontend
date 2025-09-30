import { Image } from '../image/image'
import { LinkOverlay } from '../link/link-overlay'

type LogoProps = {
  href?: string
  src?: string
  testid?: string
}

export const Logo = ({ href = '/', src, testid }: LogoProps): React.JSX.Element => (
  <LinkOverlay aria-label="Home" href={href}>
    <Image src={src} alt="CWM Logo" height={37} data-testid={testid} />
  </LinkOverlay>
)
