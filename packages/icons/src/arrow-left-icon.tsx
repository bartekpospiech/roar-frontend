import { Icon } from '@roar/ui'
import type { IconProps } from '@roar/ui'

export const ArrowLeftIcon = (props: IconProps) => (
  <Icon w={6} h={6} {...props}>
    <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 15.75L3 12m0 0l3.75-3.75M3 12h18" />
    </svg>
  </Icon>
)
