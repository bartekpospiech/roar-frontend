import { defineStyleConfig, defineStyle } from '@chakra-ui/react'

type Dict = Record<string, unknown>

export const Select: Dict = defineStyleConfig({
  baseStyle: {
    icon: defineStyle({
      color: 'brand.600',
    }),
  },
  sizes: {
    sm: { field: { fontSize: 'sm' } },
    md: { field: { fontSize: 'md' } },
    lg: { field: { fontSize: 'md' } },
  },
  variants: {
    filled: {
      field: {
        bg: 'blackAlpha.100',
        borderColor: 'blackAlpha.400',
        borderWidth: '1px',
        _placeholder: { color: 'blackAlpha.800' },
        _focus: { borderColor: 'blackAlpha.300', bg: 'blackAlpha.100' },
        _hover: { bg: 'blackAlpha.100' },
      },
    },
  },
  defaultProps: {
    variant: 'filled',
    size: 'lg',
  },
})
