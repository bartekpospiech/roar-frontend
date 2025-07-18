import { Icon } from '@roar/ui'
import type { IconProps } from '@roar/ui'

export const ChevronUpIcon = (props: IconProps) => (
  <Icon w={6} h={6} {...props}>
    <svg fill="none" viewBox="0 0 24 24" strokeWidth="1">
      <path
        d="M12 8C12.1971 8 12.3942 8.06536 12.5498 8.2054L18.7744 13.8073C19.0752 14.078 19.0752 14.5262 18.7744 14.7969C18.4735 15.0677 17.9755 15.0677 17.6747 14.7969L12 9.6899L6.3253 14.7969C6.02445 15.0677 5.52649 15.0677 5.22564 14.7969C4.92479 14.5262 4.92479 14.078 5.22564 13.8073L11.4502 8.2054C11.6058 8.06536 11.8029 8 12 8Z"
        fill="#909090"
      />
    </svg>
  </Icon>
)
