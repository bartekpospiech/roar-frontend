import { defineStyleConfig } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Switch: Dict = defineStyleConfig({
  baseStyle: {
    track: {
      bg: 'blackAlpha.700',
      _checked: {
        bg: 'brand.600',
      },
    },
  },
  defaultProps: {
    size: 'md',
  },
})
