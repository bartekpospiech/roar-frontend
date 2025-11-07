import { Icon, IconProps } from '@roar/ui'

export const JapaneseIcon = (props: IconProps) => (
  <Icon w={6} h={6} {...props}>
    <svg fill="none" viewBox="0 0 32 32" strokeWidth="1">
      <circle cx="16" cy="16" r="16" fill="#EEEEEE" />
      <path
        d="M16 23C19.866 23 23 19.866 23 16C23 12.134 19.866 9 16 9C12.134 9 9 12.134 9 16C9 19.866 12.134 23 16 23Z"
        fill="#D80027"
      />
    </svg>
  </Icon>
)
