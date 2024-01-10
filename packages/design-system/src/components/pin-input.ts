import { defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const PinInput: Dict = defineStyleConfig({
  baseStyle: {
    _disabled: {
      opacity: 0.7,
      cursor: 'not-allowed',
      pointerEvents: 'none',
      bgColor: 'blackAlpha.100',
    },
  },
  variants: {
    outline: {
      bg: 'blackAlpha.100',
      borderColor: 'blackAlpha.300',
      _placeholder: { color: 'blackAlpha.600' },
    },
    filled: {
      bg: 'blackAlpha.300',
      borderColor: 'blackAlpha.500',
      _placeholder: { color: 'blackAlpha.600' },
    },
  },

  defaultProps: {
    variant: 'outline',
    size: 'lg',
  },
})
