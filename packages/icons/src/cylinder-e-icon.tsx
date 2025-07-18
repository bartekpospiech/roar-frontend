import { Icon, IconProps } from '@roar/ui'

export const CylinderEIcon = (props: IconProps) => (
  <Icon w={8} h={8} {...props}>
    <svg fill="none" viewBox="0 0 32 32" strokeWidth="1" stroke="currentColor">
      <circle cx="16" cy="16" r="15.5" fill="#F1F7F9" stroke="#C8E0EA" />
      <path
        d="M19.097 21H13.343V11.004H19.097V12.74H15.457V14.938H18.845V16.674H15.457V19.25H19.097V21Z"
        fill="#93000A"
      />
    </svg>
  </Icon>
)
