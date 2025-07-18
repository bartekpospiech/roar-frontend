import { Icon } from '@roar/ui'
import type { IconProps } from '@roar/ui'

export const ChevronDownIcon = (props: IconProps) => (
  <Icon w={6} h={6} {...props}>
    <svg fill="none" viewBox="0 0 24 24" strokeWidth="1">
      <path d="M12 15C12.1971 15 12.3942 14.9346 12.5498 14.7946L18.7744 9.19273C19.0752 8.92197 19.0752 8.47382 18.7744 8.20307C18.4735 7.93231 17.9755 7.93231 17.6747 8.20307L12 13.3101L6.3253 8.20307C6.02445 7.93231 5.52649 7.93231 5.22564 8.20307C4.92479 8.47382 4.92479 8.92197 5.22564 9.19273L11.4502 14.7946C11.6058 14.9346 11.8029 15 12 15Z" />
    </svg>
  </Icon>
)
