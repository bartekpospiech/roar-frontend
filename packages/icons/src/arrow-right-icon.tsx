import { Icon } from '@roar/ui'
import type { IconProps } from '@roar/ui'

export const ArrowRightIcon = (props: IconProps) => (
  <Icon w={6} h={6} {...props}>
    <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
    </svg>
  </Icon>
)
