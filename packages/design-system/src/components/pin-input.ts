import { defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const PinInput: Dict = defineStyleConfig({
  variants: {
    outline: {
      bg: 'blackAlpha.100',
      borderColor: 'blackAlpha.400',
      _placeholder: { color: 'blackAlpha.600' },
      _focus: { bg: 'blackAlpha.100' },
      _hover: { bg: 'blackAlpha.100' },
      _disabled: { opacity: 0.7, bgColor: 'blackAlpha.100' },
    },
    filled: {
      bg: 'blackAlpha.300',
      borderColor: 'blackAlpha.400',
      _placeholder: { color: 'blackAlpha.600' },
      _focus: { bg: 'blackAlpha.100' },
      _hover: { bg: 'blackAlpha.100' },
    },
  },

  defaultProps: {
    variant: 'outline',
    size: 'lg',
  },
})
