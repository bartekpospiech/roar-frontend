import { Icon, IconProps } from '@chakra-ui/react'

export const ClockIcon = (props: IconProps) => (
  <Icon w={8} h={8} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </Icon>
)
