import { Switch as ChakraSwitch } from '@chakra-ui/react'
import { CheckIcon } from '@roar/icons'

type SwitchProps = {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  size?: 'sm' | 'md' | 'lg'
  label?: string
}

export const Switch = ({ checked, label, onCheckedChange, size = 'lg' }: SwitchProps) => (
  <ChakraSwitch.Root
    checked={checked}
    onCheckedChange={e => onCheckedChange(e.checked)}
    my={3}
    size={size}
    data-testid="switch-root"
  >
    <ChakraSwitch.HiddenInput />
    <ChakraSwitch.Control>
      <ChakraSwitch.Thumb>
        <ChakraSwitch.ThumbIndicator>
          <CheckIcon w={3} h={3} color="primary.light" strokeWidth={3} />
        </ChakraSwitch.ThumbIndicator>
      </ChakraSwitch.Thumb>
    </ChakraSwitch.Control>
    <ChakraSwitch.Label>{label}</ChakraSwitch.Label>
  </ChakraSwitch.Root>
)
