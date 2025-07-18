import { ChevronDownIcon } from '@roar/icons'
import { Icon } from '@roar/ui'

type PopoverIconProps = {
  isOpen: boolean
}

export const PopoverIcon = ({ isOpen }: PopoverIconProps) => {
  const iconStyles = {
    transform: isOpen ? 'rotate(-180deg)' : undefined,
    transition: 'transform 0.2s',
    transformOrigin: 'center',
  }
  return (
    <Icon aria-hidden style={iconStyles} h="6" w="6" fill="none" viewBox="0 0 24 24" strokeWidth="1">
      <ChevronDownIcon />
    </Icon>
  )
}
