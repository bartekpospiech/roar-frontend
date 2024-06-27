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
  return <Icon aria-hidden icon={ChevronDownIcon} __css={iconStyles} />
}
