import { Icon, IconProps } from '@roar/ui'

export const CylinderWhiteIcon = (props: IconProps) => (
  <Icon w={5} h={5} {...props}>
    <svg fill="none" viewBox="0 0 24 24" strokeWidth="0.5" stroke="currentColor">
      <circle cx="12" cy="12" r="12" fill="white" />
      <path
        d="M15.097 17H9.34301V7.004H15.097V8.74H11.457V10.938H14.845V12.674H11.457V15.25H15.097V17Z"
        fill="#1A1A1A"
      />
    </svg>
  </Icon>
)
