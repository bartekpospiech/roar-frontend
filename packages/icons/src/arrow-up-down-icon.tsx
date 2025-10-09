import { Icon } from '@roar/ui'
import type { IconProps } from '@roar/ui'

export const ArrowUpDownIcon = (props: IconProps) => (
  <Icon w={6} h={6} {...props}>
    <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
    </svg>
  </Icon>
)
