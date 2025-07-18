import { Icon, IconProps } from '@roar/ui'

export const PlusIcon = (props: IconProps) => (
  <Icon w={6} h={6} {...props}>
    <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  </Icon>
)
